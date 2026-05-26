/**
 * 既存 products 行に car_slug / brand_slug / category_slug を付与
 * 事前: supabase/products-search-columns.sql と products-rls-only.sql（UPDATE ポリシー）
 */
const fs = require("fs");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");
const { buildProductMeta } = require("./product-meta");

const ROOT = path.join(__dirname, "..");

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

async function main() {
  loadEnvLocal();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.error("Supabase の環境変数を .env.local に設定してください。");
    process.exit(1);
  }

  const supabase = createClient(url, key);
  const pageSize = 500;
  let offset = 0;
  let updated = 0;

  while (true) {
    const { data, error } = await supabase
      .from("products")
      .select("id, title, product_url")
      .range(offset, offset + pageSize - 1);

    if (error) {
      console.error(error.message);
      if (error.message.includes("car_slug")) {
        console.error("先に supabase/products-search-columns.sql を実行してください。");
      }
      process.exit(1);
    }
    if (!data?.length) break;

    for (const row of data) {
      const meta = buildProductMeta(row);
      const { error: upErr } = await supabase
        .from("products")
        .update(meta)
        .eq("id", row.id);
      if (upErr) {
        console.error(`更新失敗 id=${row.id}:`, upErr.message);
        process.exit(1);
      }
      updated += 1;
    }

    console.log(`  処理済み ${updated} 件`);
    if (data.length < pageSize) break;
    offset += pageSize;
  }

  console.log(`\n完了: ${updated} 件のメタデータを更新しました。`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
