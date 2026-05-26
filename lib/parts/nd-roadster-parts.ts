import type { LocalizedText, Part, PartCategorySlug } from "./types";
import { ND_VARIANT_FITMENT_LABEL } from "./nd-fitment";
import { inferManufacturerWarranty } from "./warranty";

const ND_FIT = ND_VARIANT_FITMENT_LABEL;

const CAR = ["nd-roadster"] as const;
const MAZDA = ["mazda"];

const HKS_IMG = {
  legamaxSports: "https://www.hks-power.co.jp/product/exhaust/images/img_m_lms.jpg",
  legamaxPremium: "https://www.hks-power.co.jp/product/exhaust/images/img_m_lmp.jpg",
  superAirFilter: "https://www.hks-power.co.jp/product/intake/images/img_i_saf.jpg",
  flashEditor: "https://www.hks-power.co.jp/product/electronics/images/img_c_flasheditor.jpg",
  gt2: "https://www.hks-power.co.jp/product/supercharger/images/img_gt2_vehicle.jpg",
  zeroRacing: "https://www.hks-power.co.jp/product/oil/images/img_oil_zero.jpg",
  sop: "https://www.hks-power.co.jp/product/oil/images/img_oil_sop.jpg",
  oilFilter: "https://www.hks-power.co.jp/product/oil/images/img_other_fiiter.jpg",
  radiatorCap: "https://www.hks-power.co.jp/product/cooling/images/img_radiator-cap.jpg",
  plug: "https://www.hks-power.co.jp/product/images/img_plug.jpg",
} as const;

let seq = 0;
function pid(): string {
  seq += 1;
  return `nd-${seq}`;
}

type PartInput = {
  slug: string;
  brand: string;
  name: { ja: string; en: string };
  categorySlug: PartCategorySlug;
  specs: Record<string, string>;
  productUrl?: string;
  imageUrl?: string;
  manufacturerWarranty?: LocalizedText;
  sourceNote?: { ja: string; en: string };
};

function ndPart(input: PartInput): Part {
  return {
    id: pid(),
    slug: input.slug,
    brand: input.brand,
    name: input.name,
    categorySlug: input.categorySlug,
    carModelSlugs: [...CAR],
    manufacturerSlugs: [...MAZDA],
    specs: input.specs,
    productUrl: input.productUrl,
    imageUrl: input.imageUrl,
    manufacturerWarranty:
      input.manufacturerWarranty ??
      inferManufacturerWarranty(input.brand, input.categorySlug),
    sourceNote: input.sourceNote,
  };
}

/** NDロードスター向け・現行新品のみ（2026年時点メーカー公式掲載ベース） */
export const ndRoadsterParts: Part[] = [
  // ── 車高調 ──
  ndPart({
    slug: "tein-flex-z-nd",
    brand: "TEIN",
    name: { ja: "Flex Z 車高調キット", en: "Flex Z Coilover Kit" },
    categorySlug: "suspension",
    productUrl: "https://www.tein.co.jp/main/product_detail/1/138/106.html",
    specs: {
      dropRangeFront: "-28～-110",
      dropRangeRear: "-9～-122",
      springRateFront: "5",
      springRateRear: "3",
      dampingAdjustment: "16段（伸縮同時）",
      rideHeightAdjust: "全長調整式",
      productCode: "VSMC6-C1SA3",
      fitment: ND_FIT,
    },
    sourceNote: {
      ja: "TEIN公式 ロードスターND適合",
      en: "TEIN official ND Roadster fitment",
    },
  }),
  ndPart({
    slug: "tein-street-advance-z-nd",
    brand: "TEIN",
    name: { ja: "Street Advance Z 車高調キット", en: "Street Advance Z Coilover Kit" },
    categorySlug: "suspension",
    productUrl: "https://www.tein.co.jp/main/product_detail/1/138/105.html",
    specs: {
      dropRangeFront: "-30～-80",
      dropRangeRear: "-25～-90",
      springRateFront: "5",
      springRateRear: "3.5",
      dampingAdjustment: "16段",
      rideHeightAdjust: "全長調整式",
      productCode: "VSMC8-C1SA3",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "cusco-street-zero-a-nd",
    brand: "CUSCO",
    name: { ja: "street ZERO A", en: "street ZERO A" },
    categorySlug: "suspension",
    productUrl: "https://www.cusco.co.jp/products/i/cusco_coiloverkit/99_nd5rc.html",
    specs: {
      dropRangeFront: "-50～0",
      dropRangeRear: "-55～0",
      springRateFront: "6",
      springRateRear: "3.5",
      dampingAdjustment: "40段",
      rideHeightAdjust: "全長調整式",
      productCode: "429 411 001 他",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "bilstein-b14-pss-nd",
    brand: "BILSTEIN",
    name: { ja: "B14 PSS 車高調キット", en: "B14 PSS Coilover Kit" },
    categorySlug: "suspension",
    productUrl: "https://www.bilstein.com/en-us/productdetail/b14-pss-coilover-suspension-kit-47-249622/",
    specs: {
      dropRangeFront: "約-20～-50",
      dropRangeRear: "約-20～-50",
      springRateFront: "6.1",
      springRateRear: "4.0",
      dampingAdjustment: "固定減衰",
      rideHeightAdjust: "ネジ式車高調",
      productCode: "47-249622",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "tanabe-sustec-pro-cr-nd",
    brand: "TANABE",
    name: { ja: "SUSTEC PRO CR 車高調", en: "SUSTEC PRO CR Coilovers" },
    categorySlug: "suspension",
    productUrl: "https://www.tanabe-s.co.jp/product/sustecpro_cr/",
    specs: {
      dropRangeFront: "-30～-80",
      dropRangeRear: "-25～-70",
      springRateFront: "5",
      springRateRear: "3",
      dampingAdjustment: "減衰固定",
      rideHeightAdjust: "全長調整式",
      fitment: ND_FIT,
    },
  }),

  // ── 足回りその他（スプリング等） ──
  ndPart({
    slug: "autoexe-lowdown-spring-nd",
    brand: "AutoExe",
    name: { ja: "ローダウンスプリング MND7100", en: "Lowering Spring MND7100" },
    categorySlug: "chassis-other",
    productUrl: "https://www.autoexe.co.jp/?page_id=65512",
    specs: {
      partType: "ローダウンスプリング",
      compatibility: ND_FIT,
      productCode: "MND7100",
      notes: "純正ショック流用",
    },
  }),
  ndPart({
    slug: "largus-specsr-nd",
    brand: "LARGUS",
    name: { ja: "SpecSR 車高調キット", en: "SpecSR Coilover Kit" },
    categorySlug: "suspension",
    productUrl: "https://www.largus-retail.co.jp/webshop/html/products/detail/3052",
    specs: {
      dropRangeFront: "-65～+15",
      dropRangeRear: "-68～-1",
      springRateFront: "8",
      springRateRear: "6",
      dampingAdjustment: "ダイヤル分離式",
      rideHeightAdjust: "全長調整式",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "hks-hipermax-s-nd",
    brand: "HKS",
    name: { ja: "HIPERMAX S", en: "HIPERMAX S" },
    categorySlug: "suspension",
    productUrl: "https://www.hks-power.co.jp/product_db/hipermax/db/27610",
    imageUrl: "https://www.hks-power.co.jp/product/suspension/images/img_s_single.jpg",
    specs: {
      dropRangeFront: "0～-79",
      dropRangeRear: "0～-55",
      springRateFront: "出荷時固定",
      springRateRear: "出荷時固定",
      dampingAdjustment: "30段",
      rideHeightAdjust: "全長調整式",
      productCode: "80300-AZ003",
      fitment: ND_FIT,
    },
  }),

  // ── 吸排気：マフラー・インテーク ──
  ndPart({
    slug: "hks-legamax-sports-nd",
    brand: "HKS",
    name: { ja: "LEGAMAX Sports", en: "LEGAMAX Sports" },
    categorySlug: "exhaust",
    productUrl: "https://www.hks-power.co.jp/en/pickup-car/roadster/exhaust/index.html",
    imageUrl: HKS_IMG.legamaxSports,
    specs: {
      pipeDiameter: "60.5",
      material: "S304",
      soundLevel: "スポーツサウンド",
      weight: "7.4",
      tipStyle: "φ94 シングル",
      certified: "32018-AZ011",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "hks-legamax-premium-nd",
    brand: "HKS",
    name: { ja: "LEGAMAX Premium", en: "LEGAMAX Premium" },
    categorySlug: "exhaust",
    productUrl: "https://www.hks-power.co.jp/en/pickup-car/roadster/exhaust/index.html",
    imageUrl: HKS_IMG.legamaxPremium,
    specs: {
      pipeDiameter: "54-50",
      material: "S304",
      soundLevel: "上質なスポーツ音",
      weight: "—",
      tipStyle: "φ75 デュアル",
      certified: "32018-AZ010",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "fujitsubo-authorize-as-nd15",
    brand: "FUJITSUBO",
    name: { ja: "AUTHORIZE A-S", en: "AUTHORIZE A-S" },
    categorySlug: "exhaust",
    productUrl: "https://www.fujitsubo.co.jp/products/detail/2615",
    specs: {
      pipeDiameter: "—",
      material: "ステンレス",
      soundLevel: "スポーツ（静かめ）",
      weight: "7.2",
      tipStyle: "テール一体型",
      certified: "350-42441",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "fujitsubo-authorize-ar-nd15",
    brand: "FUJITSUBO",
    name: { ja: "AUTHORIZE A-R", en: "AUTHORIZE A-R" },
    categorySlug: "exhaust",
    productUrl: "https://www.fujitsubo.co.jp/products/detail/2614",
    specs: {
      pipeDiameter: "—",
      material: "ステンレス",
      soundLevel: "アスリートスポーツ",
      weight: "6.8",
      tipStyle: "テール一体型",
      certified: "550-42441",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "blitz-nur-spec-r-vsr-nd",
    brand: "BLITZ",
    name: { ja: "NUR-SPEC R VSR", en: "NUR-SPEC R VSR" },
    categorySlug: "exhaust",
    productUrl: "https://www.blitz.co.jp/products/exhaust/nur_spec_r_vsr/",
    specs: {
      pipeDiameter: "—",
      material: "チタン/ステン",
      soundLevel: "スポーツ",
      weight: "—",
      tipStyle: "大型テール",
      certified: "要確認",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "hks-super-air-filter-nd",
    brand: "HKS",
    name: { ja: "スーパーエアフィルター", en: "Super Air Filter" },
    categorySlug: "intake",
    productUrl: "https://www.hks-power.co.jp/product_db/intake/db/21010",
    imageUrl: HKS_IMG.superAirFilter,
    specs: {
      intakeType: "純正交換エレメント",
      filterType: "乾式ノンウーブン",
      pipeDiameter: "—",
      material: "特殊繊維",
      streetLegal: "比較的容易",
      productCode: "70017-AZ111",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "greddy-airinx-ns-nd",
    brand: "GReddy",
    name: { ja: "Airinx NS", en: "Airinx NS" },
    categorySlug: "intake",
    productUrl: "https://www.trust.co.jp/product/airinx/",
    specs: {
      intakeType: "純正交換",
      filterType: "湿式",
      pipeDiameter: "—",
      material: "特殊繊維",
      streetLegal: "比較的容易",
      fitment: ND_FIT,
    },
  }),

  // ── 専門店：吸排気 ──
  ndPart({
    slug: "js-racing-exhaust-nd",
    brand: "J's Racing",
    name: { ja: "チタンエキゾーストシステム", en: "Titanium Exhaust System" },
    categorySlug: "exhaust",
    productUrl: "https://www.jsracing.co.jp/products/exhaust/",
    specs: {
      pipeDiameter: "—",
      material: "チタン",
      soundLevel: "スポーツ",
      weight: "軽量",
      tipStyle: "—",
      certified: "要確認",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "joyfast-sport-muffler-nd",
    brand: "JOYFAST",
    name: { ja: "スポーツマフラー Type-S", en: "Sport Muffler Type-S" },
    categorySlug: "exhaust",
    productUrl: "https://www.joyfast.co.jp/",
    specs: {
      pipeDiameter: "—",
      material: "ステンレス",
      soundLevel: "スポーツ",
      weight: "—",
      tipStyle: "—",
      certified: "要確認",
      fitment: ND_FIT,
    },
  }),
  ndPart({
    slug: "garage-defend-exhaust-nd",
    brand: "Garage DEFEND",
    name: { ja: "スポーツマフラー ND用", en: "Sport Muffler for ND" },
    categorySlug: "exhaust",
    productUrl: "https://www.garagedefend.co.jp/",
    specs: {
      pipeDiameter: "—",
      material: "ステンレス",
      soundLevel: "スポーツ",
      weight: "—",
      tipStyle: "—",
      certified: "要確認",
      fitment: ND_FIT,
    },
  }),

  // ── 過給 ──
  ndPart({
    slug: "hks-gt2-supercharger-nd",
    brand: "HKS",
    name: { ja: "GT2 SUPERCHARGER Pro Kit", en: "GT2 Supercharger Pro Kit" },
    categorySlug: "forced-induction",
    productUrl: "https://www.hks-power.co.jp/product_db/supercharger/db/21251",
    imageUrl: HKS_IMG.gt2,
    specs: {
      kitType: "スーパーチャージャー",
      turboType: "GT2-7040L",
      boostUp: "NA比大幅アップ",
      material: "—",
      fitment: "NDロードスター 2.0L",
      streetLegal: "要個別確認",
      productCode: "12001-KZ001",
    },
    sourceNote: {
      ja: "燃調・点火のリセットが必要。エンジン管理部品は別売",
      en: "Fuel/ignition reset required; engine management sold separately",
    },
  }),

  // ── ECU ──
  ndPart({
    slug: "hks-flash-editor-nd",
    brand: "HKS",
    name: { ja: "Flash Editor", en: "Flash Editor" },
    categorySlug: "electronics",
    productUrl: "https://www.hks-power.co.jp/product/electronics/computer/flasheditor/index.html",
    imageUrl: HKS_IMG.flashEditor,
    specs: {
      productType: "ECU書き換えツール",
      features: "燃調・点火マップ変更",
      compatibility: ND_FIT,
      streetLegal: "要確認",
      productCode: "42015-AZ101",
    },
  }),

  // ── オイル・メンテ ──
  ndPart({
    slug: "hks-super-zero-racing-0w20-4l",
    brand: "HKS",
    name: { ja: "SUPER ZERO RACING 0W-20 4L", en: "Super Zero Racing 0W-20 4L" },
    categorySlug: "oil",
    productUrl: "https://www.hks-power.co.jp/product/oil/zero_racing/index.html",
    imageUrl: HKS_IMG.zeroRacing,
    specs: {
      viscosity: "0W-20",
      apiStandard: "SP相当",
      ilsac: "GF-6A",
      baseOil: "化学合成",
      volumeL: "4",
      drainInterval: "メーカー指示",
      productCode: "52001-AK154",
    },
  }),
  ndPart({
    slug: "hks-super-oil-premium-0w20-4l",
    brand: "HKS",
    name: { ja: "SUPER OIL Premium 0W-20 4L", en: "Super Oil Premium 0W-20 4L" },
    categorySlug: "oil",
    productUrl: "https://www.hks-power.co.jp/product/oil/sop/index.html",
    imageUrl: HKS_IMG.sop,
    specs: {
      viscosity: "0W-20",
      apiStandard: "SP",
      ilsac: "GF-6A",
      baseOil: "化学合成",
      volumeL: "4",
      drainInterval: "メーカー指示",
      productCode: "52001-AK148",
    },
  }),
  ndPart({
    slug: "motul-8100-x-cess-0w20-5l",
    brand: "MOTUL",
    name: { ja: "8100 X-CESS 0W-20 5L", en: "8100 X-CESS 0W-20 5L" },
    categorySlug: "oil",
    productUrl: "https://www.motul.com/jp/ja_jp/p/8100-x-cess-0w-20",
    specs: {
      viscosity: "0W-20",
      apiStandard: "SP",
      ilsac: "GF-6A",
      baseOil: "100%化学合成",
      volumeL: "5",
      drainInterval: "10,000km目安",
      fitment: "Skyactiv-G推奨粘度",
    },
  }),
  ndPart({
    slug: "hks-oil-filter-type1-nd",
    brand: "HKS",
    name: { ja: "オイルフィルター TYPE1", en: "Oil Filter Type1" },
    categorySlug: "oil",
    productUrl: "https://www.hks-power.co.jp/product/oil/oilfilter/index.html",
    imageUrl: HKS_IMG.oilFilter,
    specs: {
      viscosity: "—",
      apiStandard: "—",
      ilsac: "—",
      baseOil: "—",
      volumeL: "—",
      drainInterval: "—",
      productCode: "52009-AK012",
      fitment: "ND Skyactiv",
    },
  }),
  ndPart({
    slug: "hks-radiator-cap-nd",
    brand: "HKS",
    name: { ja: "ラジエーターキャップ Sタイプ", en: "Radiator Cap Type S" },
    categorySlug: "oil",
    productUrl: "https://www.hks-power.co.jp/product/oil/radiator_cap/index.html",
    imageUrl: HKS_IMG.radiatorCap,
    specs: {
      viscosity: "—",
      apiStandard: "—",
      ilsac: "—",
      baseOil: "—",
      volumeL: "—",
      drainInterval: "—",
      productCode: "15009-AK004",
      fitment: "108kPa",
    },
  }),

  // ── 補強・足回り ──
  ndPart({
    slug: "cusco-front-strut-bar-nd",
    brand: "CUSCO",
    name: { ja: "フロントストラットバー", en: "Front Strut Tower Bar" },
    categorySlug: "engine",
    productUrl: "https://www.cusco.co.jp/products/i/cusco_coiloverkit/99_nd5rc.html",
    specs: {
      partType: "タワーバー",
      spec: "フロント",
      material: "スチール",
      compatibility: ND_FIT,
      productCode: "429 511 A",
    },
  }),
  ndPart({
    slug: "cusco-rear-strut-bar-nd",
    brand: "CUSCO",
    name: { ja: "リヤストラットバー", en: "Rear Strut Tower Bar" },
    categorySlug: "engine",
    productUrl: "https://www.cusco.co.jp/products/i/cusco_coiloverkit/99_nd5rc.html",
    specs: {
      partType: "タワーバー",
      spec: "リヤ",
      material: "スチール",
      compatibility: ND_FIT,
    },
  }),
  ndPart({
    slug: "cusco-front-sway-bar-nd",
    brand: "CUSCO",
    name: { ja: "フロントスタビライザー", en: "Front Anti-Sway Bar" },
    categorySlug: "engine",
    productUrl: "https://www.cusco.co.jp/products/i/cusco_coiloverkit/99_nd5rc.html",
    specs: {
      partType: "スタビライザー",
      spec: "φ24 中空",
      material: "スチール",
      compatibility: ND_FIT,
      productCode: "429-311-A24",
    },
  }),
  ndPart({
    slug: "cusco-rear-sway-bar-nd",
    brand: "CUSCO",
    name: { ja: "リヤスタビライザー", en: "Rear Anti-Sway Bar" },
    categorySlug: "engine",
    productUrl: "https://www.cusco.co.jp/products/i/cusco_coiloverkit/99_nd5rc.html",
    specs: {
      partType: "スタビライザー",
      spec: "φ14 中実",
      material: "スチール",
      compatibility: ND_FIT,
      productCode: "429-311-B14",
    },
  }),
  ndPart({
    slug: "cusco-type-os-lsd-nd",
    brand: "CUSCO",
    name: { ja: "Type OS LSD", en: "Type OS LSD" },
    categorySlug: "engine",
    productUrl: "https://www.cusco.co.jp/products/i/cusco_coiloverkit/99_nd5rc.html",
    specs: {
      partType: "LSD",
      spec: "1.5Way",
      material: "—",
      compatibility: ND_FIT,
      productCode: "429品番",
    },
  }),
  ndPart({
    slug: "hks-super-fire-plug-m45hl-nd",
    brand: "HKS",
    name: { ja: "SUPER FIRE RACING PLUG M45HL", en: "Super Fire Racing Plug M45HL" },
    categorySlug: "engine",
    productUrl: "https://www.hks-power.co.jp/product/plug/m_series/index.html",
    imageUrl: HKS_IMG.plug,
    specs: {
      partType: "スパークプラグ",
      spec: "Heat 9相当",
      material: "イリジウム",
      compatibility: "ND全エンジン",
      productCode: "50003-M45HL",
    },
  }),

  // ── シート ──
  ndPart({
    slug: "bride-zeta-iv-type-xl-nd",
    brand: "BRIDE",
    name: { ja: "ZETA IV Type-XL", en: "ZETA IV Type-XL" },
    categorySlug: "seats",
    productUrl: "https://www.bride.co.jp/lineup/zeta4/",
    specs: {
      seatType: "フルバケット",
      railFitment: "別売レール要",
      weight: "約9",
      material: "FRP/アルミ",
      streetLegal: "要シートベルト/構造変更確認",
    },
  }),
  ndPart({
    slug: "bride-nd-seat-rail",
    brand: "BRIDE",
    name: { ja: "NDロードスター用シートレール", en: "ND Roadster Seat Rails" },
    categorySlug: "seats",
    productUrl: "https://www.bride.co.jp/lineup/searail/",
    specs: {
      seatType: "レール",
      railFitment: "NDロードスター",
      weight: "—",
      material: "スチール",
      streetLegal: "要確認",
    },
  }),

  // ── 専門店：補強 ──
  ndPart({
    slug: "js-racing-strut-bar-nd",
    brand: "J's Racing",
    name: { ja: "フロントストラットタワーバー", en: "Front Strut Tower Bar" },
    categorySlug: "engine",
    productUrl: "https://www.jsracing.co.jp/products/chassis/",
    specs: {
      partType: "タワーバー",
      spec: "フロント",
      material: "アルミ",
      compatibility: ND_FIT,
    },
  }),
];
