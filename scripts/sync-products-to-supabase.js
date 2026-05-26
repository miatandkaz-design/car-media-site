/**
 * マツダ公式・AutoExe・HKS のスクレイプデータを Supabase products テーブルへ保存
 *
 * 事前: supabase/products-setup.sql を SQL Editor で実行
 * 使い方: node scripts/sync-products-to-supabase.js
 *         npm run sync:products
 */
const fs = require("fs");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");
const { buildProductMeta } = require("./product-meta");

const ROOT = path.join(__dirname, "..");
const OEM_JSON = path.join(ROOT, "data", "nd-oem-products.json");
const HKS_JSON = path.join(ROOT, "data", "hks-products.json");

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

/** 一覧用はフルURL（#含む）をキーにする */
function urlKey(url) {
  return (url || "").trim();
}

function loadOemProducts() {
  if (!fs.existsSync(OEM_JSON)) {
    console.warn(`スキップ: ${OEM_JSON} がありません（npm run scrape:nd-oem）`);
    return [];
  }
  const data = JSON.parse(fs.readFileSync(OEM_JSON, "utf8"));
  const carSlug = data.carSlug || "nd-roadster";
  return (data.products || []).map((p) => {
    const row = {
      title: p.name,
      product_url: urlKey(p.productUrl),
      image_url: p.imageUrl || null,
    };
    const meta = buildProductMeta(row);
    return { ...row, ...meta, car_slug: meta.car_slug ?? carSlug };
  });
}

function loadHksProducts() {
  if (!fs.existsSync(HKS_JSON)) {
    console.warn(
      `スキップ: ${HKS_JSON} がありません（SAVE_JSON=1 npm run scrape:hks）`,
    );
    return [];
  }
  const data = JSON.parse(fs.readFileSync(HKS_JSON, "utf8"));
  return (data.products || []).map((p) => {
    const row = {
      title: p.name,
      product_url: urlKey(p.url),
      image_url: p.image || null,
    };
    return { ...row, ...buildProductMeta(row) };
  });
}

function dedupeByUrl(rows) {
  const map = new Map();
  for (const row of rows) {
    if (!row.product_url || !row.title) continue;
    const key = row.product_url;
    if (!map.has(key)) {
      map.set(key, row);
    }
  }
  return [...map.values()];
}

async function fetchExistingUrls(supabase) {
  const urls = new Set();
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from("products")
      .select("product_url")
      .range(from, from + pageSize - 1);

    if (error) throw error;
    if (!data?.length) break;
    for (const row of data) {
      if (row.product_url) urls.add(row.product_url);
    }
    if (data.length < pageSize) break;
    from += pageSize;
  }

  return urls;
}

async function main() {
  loadEnvLocal();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(
    /\/rest\/v1\/?$/,
    "",
  ).replace(/\/$/, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.error(
      "NEXT_PUBLIC_SUPABASE_URL と SUPABASE_SERVICE_ROLE_KEY（ローカルは .env.local、CI は GitHub Secrets）を設定してください。",
    );
    process.exit(1);
  }

  const supabase = createClient(url, key);

  const oem = loadOemProducts();
  const hks = loadHksProducts();
  const all = dedupeByUrl([...oem, ...hks]);

  console.log(`読み込み: マツダ/AutoExe ${oem.length} 件, HKS ${hks.length} 件`);
  console.log(`重複除去後: ${all.length} 件\n`);

  const { error: tableCheck } = await supabase
    .from("products")
    .select("id")
    .limit(1);

  if (tableCheck?.message?.includes("does not exist")) {
    console.error(
      "products テーブルがありません。supabase/products-setup.sql を Supabase SQL Editor で実行してください。",
    );
    process.exit(1);
  }
  if (tableCheck) {
    console.error("Supabase エラー:", tableCheck.message);
    process.exit(1);
  }

  const { count: spoonDeleteCount, error: spoonDeleteError } = await supabase
    .from("products")
    .delete({ count: "exact" })
    .ilike("product_url", "%spoonsports.com%");

  if (spoonDeleteError) {
    console.warn("Spoon 削除スキップ:", spoonDeleteError.message);
  } else if (spoonDeleteCount) {
    console.log(`Supabase から Spoon 関連を ${spoonDeleteCount} 件削除\n`);
  }

  const existingUrls = await fetchExistingUrls(supabase);
  const toInsert = all.filter((row) => !existingUrls.has(row.product_url));

  console.log(`既存 URL: ${existingUrls.size} 件`);
  console.log(`新規保存: ${toInsert.length} 件`);
  console.log(`スキップ（同一 product_url）: ${all.length - toInsert.length} 件\n`);

  if (toInsert.length === 0) {
    console.log("保存する新規商品はありません。");
    return;
  }

  const chunkSize = 100;
  let inserted = 0;

  for (let i = 0; i < toInsert.length; i += chunkSize) {
    const chunk = toInsert.slice(i, i + chunkSize).map(
      ({ title, product_url, image_url, car_slug, brand_slug, category_slug }) => ({
        title,
        product_url,
        image_url,
        car_slug,
        brand_slug,
        category_slug,
      }),
    );
    const { error } = await supabase.from("products").insert(chunk);

    if (error) {
      console.error(`INSERT 失敗 (offset ${i}):`, error.message);
      if (error.message.includes("row-level security")) {
        console.error(
          "Supabase SQL Editor で supabase/products-rls-only.sql を実行するか、",
        );
        console.error(
          ".env.local に SUPABASE_SERVICE_ROLE_KEY を設定して再実行してください。",
        );
      }
      process.exit(1);
    }
    inserted += chunk.length;
    console.log(`  保存済み ${inserted} / ${toInsert.length}`);
  }

  console.log(`\n完了: ${inserted} 件を products テーブルに保存しました。`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
