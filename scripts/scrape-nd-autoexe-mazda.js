/**
 * AutoExe・マツダ公式サイトから NDロードスター関連の商品一覧を取得
 *
 * 使い方: node scripts/scrape-nd-autoexe-mazda.js
 * 出力: data/nd-oem-products.json → lib/parts/oem-parts.ts 経由で比較表に統合
 * ブラウザ表示: HEADLESS=0 node scripts/scrape-nd-autoexe-mazda.js
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const {
  DEFAULT_FITMENT,
  passesNdVariantFilter,
} = require("./nd-fitment");

const OUTPUT = path.join(__dirname, "..", "data", "nd-oem-products.json");

const AUTOEXE_PAGES = [
  {
    label: "ND部品表",
    url: "https://www.autoexe.co.jp/?page_id=14921",
    mode: "parts-table",
  },
  {
    label: "NDラインアップ",
    url: "https://www.autoexe.co.jp/?page_id=52443",
    mode: "gallery",
  },
];

const MAZDA_INDEX =
  "https://www.mazda.co.jp/cars/passenger/roadster/accessories/";
const MAZDA_LINEUP =
  "https://www.mazda.co.jp/cars/passenger/roadster/accessories/lineup/";

/** @param {import('playwright').Page} page */
async function scrapeAutoExePartsTable(page, pageUrl) {
  await page.goto(pageUrl, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(2500);

  const raw = await page.evaluate(
    ({ baseUrl, defaultFitment }) => {
    const imgSrcs = [...document.querySelectorAll("img[src*='uploads']")].map(
      (img) => img.src,
    );

    /** @type {{ name: string; url: string; image: string }[]} */
    const items = [];
    const seen = new Set();

    /** @type {{ id: string; url: string }[]} */
    const sections = [];
    document.querySelectorAll("h3.wp-block-heading.has-text-color[id]").forEach((h) => {
      const id = h.id;
      if (id) sections.push({ id, url: `${baseUrl}#${id}` });
    });

    function sectionUrlForRow(row) {
      const table = row.closest("table");
      if (!table) return baseUrl;

      let el = table.previousElementSibling;
      while (el) {
        if (el.matches?.("h3[id]")) return `${baseUrl}#${el.id}`;
        const nested = el.querySelector?.("h3[id]");
        if (nested?.id) return `${baseUrl}#${nested.id}`;
        el = el.previousElementSibling;
      }

      let parent = table.parentElement;
      while (parent && parent !== document.body) {
        const headings = parent.querySelectorAll("h3[id]");
        if (headings.length) {
          return `${baseUrl}#${headings[headings.length - 1].id}`;
        }
        parent = parent.parentElement;
      }

      for (const s of sections) {
        const anchor = document.getElementById(s.id);
        if (anchor?.contains(table)) return s.url;
      }
      return baseUrl;
    }

    function findImage(partNo) {
      const tokens = [];
      const compact = partNo.replace(/\s+/g, "");
      if (compact.length >= 4) tokens.push(compact.toLowerCase());
      for (const m of partNo.match(/[A-Z]{2,4}\d[A-Z0-9-]*/gi) || []) {
        if (m.length >= 4) tokens.push(m.toLowerCase());
      }
      for (const chunk of partNo.split(/\s+/)) {
        const c = chunk.replace(/\s+/g, "").toLowerCase();
        if (c.length >= 6) tokens.push(c);
      }
      tokens.sort((a, b) => b.length - a.length);
      for (const token of tokens) {
        const hit = imgSrcs.find((src) => src.toLowerCase().includes(token));
        if (hit) return hit;
      }
      return "";
    }

    document.querySelectorAll("table tr").forEach((tr) => {
      const cells = [...tr.querySelectorAll("td")].map((c) =>
        c.textContent?.replace(/\s+/g, " ").trim(),
      );
      if (cells.length < 3) return;
      const name = cells[0];
      const fitment = cells[1] || "";
      const partNo = cells[2];
      if (!name || name.length < 2 || !partNo) return;

      const rowUrl = sectionUrlForRow(tr);

      const link = tr.querySelector("a[href*='autoexe.co.jp']");
      const url = link?.href?.split("#")[0] || rowUrl;
      const image = tr.querySelector("img[src*='uploads']")?.src || findImage(partNo);
      const key = `${name}|${partNo}|${url}`;
      if (seen.has(key)) return;
      seen.add(key);

      const displayName =
        partNo.length <= 40 ? `${name}（${partNo}）` : name;

      items.push({
        name: displayName,
        url,
        image: image || "",
        fitment: fitment || defaultFitment,
      });
    });

    return items;
  },
    { baseUrl: pageUrl.split("#")[0], defaultFitment: DEFAULT_FITMENT },
  );

  return raw.filter((item) =>
    passesNdVariantFilter(item.fitment || "", item.url, "autoexe"),
  );
}

/** @param {import('playwright').Page} page */
async function scrapeAutoExeGallery(page, pageUrl) {
  await page.goto(pageUrl, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(2500);

  const raw = await page.evaluate(
    ({ baseUrl, defaultFitment }) => {
    const skipSrc = /logo|btnIcon|arrow|shadow|gensuihi|Brake-partImg/i;
    const skipName = /^(previous|next|Shadow|減衰比|ブレーキ 効き)/i;
    /** @type {{ name: string; url: string; image: string }[]} */
    const items = [];
    const seen = new Set();

    document.querySelectorAll("a").forEach((a) => {
      const img = a.querySelector("img[src*='uploads']");
      if (!img || skipSrc.test(img.src)) return;

      let name =
        img.alt?.replace(/\s+/g, " ").trim() ||
        a.textContent?.replace(/\s+/g, " ").trim() ||
        "";
      if (!name || name.length < 4 || skipName.test(name)) return;
      if (!/roadster|ロードスター|ND|スタイリング|マフラー|インテリア|フロア|チタン/i.test(name)) {
        return;
      }

      const image = img.src;
      let url = a.href?.split("#")[0] || "";
      if (!url || url === image || /\.(jpg|jpeg|png|gif|webp)$/i.test(url)) {
        url = baseUrl;
      }

      const key = `${name}|${image}`;
      if (seen.has(key)) return;
      seen.add(key);
      items.push({
        name,
        url,
        image,
        fitment: defaultFitment,
      });
    });

    return items;
  },
    { baseUrl: pageUrl, defaultFitment: DEFAULT_FITMENT },
  );

  return raw.filter((item) =>
    passesNdVariantFilter(item.fitment || "", item.url, "autoexe"),
  );
}

/** @param {import('playwright').Page} page */
async function scrapeMazdaDetailLinks(page, url) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(5000);
  for (let i = 0; i < 15; i++) {
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(400);
  }
  await page.waitForTimeout(1500);

  return page.evaluate(({ defaultFitment }) => {
    /** @type {{ name: string; url: string; image: string }[]} */
    const items = [];
    const seen = new Set();

    document.querySelectorAll('a[href*="/accessories/detail/"]').forEach((a) => {
      const href = a.href.split("#")[0];
      const img = a.querySelector("img");
      let name = (a.textContent || "")
        .replace(/¥[\d,]+.*$/, "")
        .replace(/￥[\d,]+.*$/, "")
        .replace(/\s+/g, " ")
        .trim();
      if (!name && img?.alt) name = img.alt.trim();
      if (!name) return;
      if (seen.has(href)) return;
      seen.add(href);
      items.push({
        name,
        url: href,
        image: img?.src || "",
        fitment: defaultFitment,
      });
    });

    return items;
  }, { defaultFitment: DEFAULT_FITMENT });
}

/** @param {import('playwright').Page} page */
async function scrapeMazdaInlineProducts(page, url) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(8000);
  for (let i = 0; i < 12; i++) {
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(500);
  }

  return page.evaluate(({ pageUrl, defaultFitment }) => {
    /** @type {{ name: string; url: string; image: string }[]} */
    const results = [];
    const main = document.querySelector("main") || document.body;

    main.querySelectorAll("h2,h3,h4,h5,p,li,dt,dd").forEach((el) => {
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!/[¥￥][\d,]+/.test(text)) return;
      if (text.length > 180) return;

      const priceMatch = text.match(/[¥￥]([\d,]+)/);
      if (!priceMatch) return;
      const price = Number(priceMatch[1].replace(/,/g, ""));
      if (price > 600000) return;

      let name = text.replace(/[¥￥][\d,]+.*$/, "").trim();
      if (name.length < 4 || name.length > 120) return;
      if (/取付費込|本体価格|設定がありません/.test(name)) return;
      if (/^(MAZDA |新型 )/.test(name) && /SUV|コンパクト|ワゴン|バン|トラック|セダン/.test(name)) {
        return;
      }

      const block =
        el.closest("section") ||
        el.closest("[class*='teaser']") ||
        el.closest("[class*='product']") ||
        el.closest("li") ||
        el.parentElement;

      const img =
        block?.querySelector(
          "img[src*='loption'], img[src*='roadster/'][src*='.JPG'], img[src*='roadster/'][src*='.jpg']",
        ) || block?.querySelector("img[src*='content/dam'][src*='roadster']");

      if (img?.src?.includes("/common/default_s") || img?.src?.includes("/common/hover_s")) {
        return;
      }

      results.push({
        name,
        url: pageUrl,
        image: img?.src || "",
        fitment: defaultFitment,
      });
    });

    const uniq = new Map();
    results.forEach((r) => {
      if (!uniq.has(r.name)) uniq.set(r.name, r);
    });
    return [...uniq.values()];
  }, { pageUrl: url, defaultFitment: DEFAULT_FITMENT });
}

/** @param {import('playwright').Page} page */
async function collectMazdaSubpages(page) {
  await page.goto(MAZDA_INDEX, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(3000);

  return page.evaluate(({ indexUrl, lineupUrl }) => {
    const urls = new Set([lineupUrl]);
    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.href.split("#")[0];
      if (!href.includes("/cars/passenger/roadster/accessories/")) return;
      if (href.includes("/detail/") || href.includes("simulation")) return;
      if (href === indexUrl) return;
      urls.add(href);
    });
    return [...urls];
  }, { indexUrl: MAZDA_INDEX, lineupUrl: MAZDA_LINEUP });
}

/** @param {{ name: string; url: string; image: string }[]} items */
function normalizeName(name) {
  return name.replace(/[¥￥][\d,]+.*$/, "").replace(/\s+/g, " ").trim();
}

function productScore(item) {
  return (
    (item.url.includes("/detail/") ? 4 : 0) +
    (item.image ? 2 : 0) +
    (normalizeName(item.name).length > 8 ? 1 : 0)
  );
}

function dedupeProducts(items) {
  const map = new Map();
  for (const item of items) {
    const key = item.url.includes("/detail/")
      ? item.url
      : `${normalizeName(item.name)}|${item.url}`;
    const prev = map.get(key);
    if (!prev || productScore(item) > productScore(prev)) {
      map.set(key, item);
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "ja"));
}

async function main() {
  const headless = process.env.HEADLESS !== "0";
  const browser = await chromium.launch({ headless });
  const context = await browser.newContext({
    locale: "ja-JP",
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();

  /** @type {{ name: string; url: string; image: string }[]} */
  let autoexeProducts = [];

  console.log("=== AutoExe ===\n");
  for (const { label, url, mode } of AUTOEXE_PAGES) {
    console.log(`取得中: ${label} (${url})`);
    try {
      const batch =
        mode === "gallery"
          ? await scrapeAutoExeGallery(page, url)
          : await scrapeAutoExePartsTable(page, url);
      console.log(`  → ${batch.length} 件`);
      autoexeProducts = autoexeProducts.concat(batch);
    } catch (err) {
      console.warn(`  スキップ: ${err.message}`);
    }
  }
  autoexeProducts = dedupeProducts(autoexeProducts);

  /** @type {{ name: string; url: string; image: string }[]} */
  let mazdaProducts = [];

  console.log("\n=== マツダ公式 ===\n");
  const subpages = await collectMazdaSubpages(page);
  console.log(`対象ページ: ${subpages.length} 件`);

  for (const url of subpages) {
    const slug = url.replace(MAZDA_INDEX, "") || "index";
    try {
      const batch = url.includes("/lineup/")
        ? await scrapeMazdaDetailLinks(page, url)
        : await scrapeMazdaInlineProducts(page, url);
      console.log(`  ${slug}: ${batch.length} 件`);
      mazdaProducts = mazdaProducts.concat(batch);
    } catch (err) {
      console.warn(`  スキップ ${slug}: ${err.message}`);
    }
  }

  mazdaProducts = dedupeProducts(mazdaProducts);

  await browser.close();

  console.log(`\n======== 結果 ========`);
  console.log(`AutoExe: ${autoexeProducts.length} 件`);
  console.log(`マツダ公式: ${mazdaProducts.length} 件\n`);

  const logProduct = (p) => {
    console.log("商品名:", p.name);
    console.log("商品URL:", p.url);
    console.log("画像URL:", p.image || "(なし)");
    console.log("");
  };

  console.log("--- AutoExe ---\n");
  autoexeProducts.forEach(logProduct);

  console.log("--- マツダ公式 ---\n");
  mazdaProducts.forEach(logProduct);

  /** @param {'autoexe'|'mazda'} source @param {{ name: string; url: string; image: string; fitment?: string }} p */
  function toRecord(source, p) {
    const name = normalizeName(p.name);
    const id = crypto
      .createHash("sha256")
      .update(`${source}:${p.url}:${name}`)
      .digest("hex")
      .slice(0, 12);
    return {
      id,
      source,
      name,
      productUrl: p.url,
      imageUrl: p.image || undefined,
      fitment: p.fitment,
    };
  }

  const payload = {
    scrapedAt: new Date().toISOString(),
    carSlug: "nd-roadster",
    products: [
      ...autoexeProducts.map((p) => toRecord("autoexe", p)),
      ...mazdaProducts.map((p) => toRecord("mazda", p)),
    ],
  };

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, JSON.stringify(payload, null, 2), "utf8");
  console.log(`\n保存: ${OUTPUT}（全 ${payload.products.length} 件）`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
