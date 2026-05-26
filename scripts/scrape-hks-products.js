/**
 * HKS公式サイトから商品一覧（商品名・URL・画像）を取得する
 *
 * 使い方: node scripts/scrape-hks-products.js
 *         npm run scrape:hks
 *
 * JSON保存: 既定ON（SAVE_JSON=0 で無効）
 * ブラウザ表示: HEADLESS=0 node scripts/scrape-hks-products.js
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const BASE = "https://www.hks-power.co.jp";
const PRODUCT_INDEX = `${BASE}/product/index.html`;
const OUTPUT = path.join(__dirname, "..", "data", "hks-products.json");
/** sync:products 用に既定で JSON 保存（SAVE_JSON=0 で無効化） */
const SAVE_JSON = process.env.SAVE_JSON !== "0";

/** @param {import('playwright').Page} page */
async function dismissCookieBanner(page) {
  const ok = page.getByRole("button", { name: "OK" });
  if (await ok.isVisible({ timeout: 2000 }).catch(() => false)) {
    await ok.click().catch(() => {});
    await page.waitForTimeout(500);
  }
}

/** @param {import('playwright').Page} page */
async function extractProducts(page) {
  return page.evaluate((base) => {
    const skipUrl =
      /\/(search|catalog|customer\/|dealer\/|sitemap|privacy)/i;
    const skipName = /^(デジタルカタログ|COPEN|HKS$)/i;
    /** @type {{ name: string; url: string; image: string }[]} */
    const items = [];
    const seen = new Set();

    document.querySelectorAll("a[href]").forEach((anchor) => {
      const href = anchor.href?.split("#")[0] ?? "";
      if (!href.includes(`${base}/product/`)) return;
      if (skipUrl.test(href)) return;
      if (href.endsWith("/product/") || href.endsWith("/product")) return;

      const img = anchor.querySelector("img");
      if (!img?.src) return;
      if (img.src.includes("logo") || img.src.includes("icon")) return;

      const name =
        img.alt?.replace(/\s+/g, " ").trim() ||
        anchor.textContent?.replace(/\s+/g, " ").trim() ||
        "";
      if (!name || name.length < 2 || name.length > 120) return;
      if (skipName.test(name)) return;
      if (seen.has(href)) return;

      seen.add(href);
      items.push({ name, url: href, image: img.src });
    });

    return items;
  }, BASE);
}

/** @param {import('playwright').Page} page */
async function collectCategoryUrls(page) {
  await page.goto(PRODUCT_INDEX, {
    waitUntil: "domcontentloaded",
    timeout: 120000,
  });
  await dismissCookieBanner(page);
  await page.waitForTimeout(1000);

  const urls = await page.evaluate((base) => {
    return [
      ...new Set(
        Array.from(document.querySelectorAll("a[href*='/product/']"))
          .map((a) => a.href.split("#")[0])
          .filter(
            (h) =>
              h.startsWith(base) &&
              h.includes("/product/") &&
              h.endsWith("/index.html") &&
              !h.includes("/search"),
          ),
      ),
    ];
  }, BASE);

  return urls.length > 0 ? urls : [`${BASE}/product/exhaust/index.html`];
}

/** @param {string} url */
function isSeriesPage(url) {
  return (
    url.includes("/product/") &&
    !url.endsWith("/index.html") &&
    !url.includes("/search") &&
    !url.includes("/catalog")
  );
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

  console.log("カテゴリ一覧を取得中…");
  const categoryUrls = await collectCategoryUrls(page);
  console.log(`カテゴリ ${categoryUrls.length} 件`);

  /** @type {Map<string, { name: string; url: string; image: string; category: string }>} */
  const productMap = new Map();
  const seriesQueue = new Set();

  for (const categoryUrl of categoryUrls) {
    const categorySlug =
      categoryUrl.match(/\/product\/([^/]+)\//)?.[1] ?? "unknown";
    console.log(`カテゴリ: ${categorySlug}`);

    try {
      await page.goto(categoryUrl, {
        waitUntil: "domcontentloaded",
        timeout: 120000,
      });
      await dismissCookieBanner(page);
      await page.waitForTimeout(800);

      const items = await extractProducts(page);
      for (const item of items) {
        if (!productMap.has(item.url)) {
          productMap.set(item.url, { ...item, category: categorySlug });
        }
        if (isSeriesPage(item.url)) {
          seriesQueue.add(item.url);
        }
      }

      const seriesLinks = await page.evaluate((base) => {
        return [
          ...new Set(
            Array.from(document.querySelectorAll("a[href*='/product/']"))
              .map((a) => a.href.split("#")[0])
              .filter(
                (h) =>
                  h.startsWith(base) &&
                  h.includes("/product/") &&
                  !h.endsWith("/index.html") &&
                  !h.includes("/search") &&
                  !h.includes("/catalog"),
              ),
          ),
        ];
      }, BASE);
      seriesLinks.forEach((u) => seriesQueue.add(u));
    } catch (err) {
      console.warn(`  スキップ (${categorySlug}):`, err.message);
    }
  }

  const maxSeries = Number(process.env.MAX_SERIES_PAGES || 100);
  console.log(`シリーズ詳細ページ ${seriesQueue.size} 件（最大 ${maxSeries} 件巡回）…`);

  let visited = 0;
  for (const seriesUrl of seriesQueue) {
    if (visited >= maxSeries) break;
    visited += 1;
    try {
      await page.goto(seriesUrl, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      await page.waitForTimeout(400);
      const items = await extractProducts(page);
      for (const item of items) {
        if (!productMap.has(item.url)) {
          const categorySlug =
            seriesUrl.match(/\/product\/([^/]+)\//)?.[1] ?? "unknown";
          productMap.set(item.url, { ...item, category: categorySlug });
        } else if (!productMap.get(item.url).image && item.image) {
          productMap.get(item.url).image = item.image;
        }
      }
    } catch {
      // 個別ページ失敗は無視
    }
  }

  await browser.close();

  const products = [...productMap.values()]
    .map(({ name, url, image }) => ({ name, url, image }))
    .sort((a, b) => a.name.localeCompare(b.name, "ja"));

  console.log(`\n======== 結果: ${products.length} 件 ========\n`);

  for (const p of products) {
    console.log("商品名:", p.name);
    console.log("商品URL:", p.url);
    console.log("画像URL:", p.image || "(なし)");
    console.log("");
  }

  if (SAVE_JSON) {
    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    fs.writeFileSync(
      OUTPUT,
      JSON.stringify(
        {
          scrapedAt: new Date().toISOString(),
          source: PRODUCT_INDEX,
          count: products.length,
          products,
        },
        null,
        2,
      ),
      "utf8",
    );
    console.log(`JSON保存: ${OUTPUT}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
