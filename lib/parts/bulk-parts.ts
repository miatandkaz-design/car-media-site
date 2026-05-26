import type { Part, PartCategorySlug } from "./types";

type CarTarget = {
  slug: string;
  manufacturers: string[];
  pcd: string;
  bolt: string;
};

const CARS: CarTarget[] = [
  { slug: "gr86", manufacturers: ["toyota"], pcd: "100-5H", bolt: "ZN8" },
  { slug: "brz", manufacturers: ["subaru"], pcd: "100-5H", bolt: "ZD8" },
  { slug: "nd-roadster", manufacturers: ["mazda"], pcd: "100-4H", bolt: "ND" },
  { slug: "swift-sport", manufacturers: ["suzuki"], pcd: "100-4H", bolt: "ZC33S" },
  { slug: "civic", manufacturers: ["honda"], pcd: "114.3-5H", bolt: "FL" },
];

let seq = 300;

function id() {
  seq += 1;
  return `p${seq}`;
}

function slugify(...parts: string[]) {
  return parts.join("-").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function part(
  brand: string,
  nameJa: string,
  nameEn: string,
  categorySlug: PartCategorySlug,
  cars: CarTarget[],
  specs: Record<string, string>,
  suffix: string,
): Part {
  const pid = id();
  return {
    id: pid,
    slug: slugify(brand, suffix, cars.map((c) => c.slug).join("-")),
    brand,
    name: { ja: nameJa, en: nameEn },
    categorySlug,
    carModelSlugs: cars.map((c) => c.slug),
    manufacturerSlugs: [...new Set(cars.flatMap((c) => c.manufacturers))],
    specs,
  };
}

function forCarPair(
  a: CarTarget,
  b: CarTarget,
  fn: (cars: CarTarget[]) => Part,
) {
  return [fn([a, b])];
}

const frPair = [CARS[0], CARS[1]] as CarTarget[];

export function generateBulkParts(): Part[] {
  const out: Part[] = [];

  // --- Exhaust (per car x product line) ---
  const exhaustLines = [
    { brand: "HKS", ja: "Legamax Premium", en: "Legamax Premium", dia: "60.5", sound: "静粛寄り" },
    { brand: "HKS", ja: "Legamax Sports", en: "Legamax Sports", dia: "60.5", sound: "スポーティ" },
    { brand: "HKS", ja: "Hi-Power SPEC-L II", en: "Hi-Power SPEC-L II", dia: "60", sound: "スポーツ" },
    { brand: "FUJITSUBO", ja: "AUTHORIZE S", en: "AUTHORIZE S", dia: "50.8", sound: "スポーティ" },
    { brand: "FUJITSUBO", ja: "Legalis S", en: "Legalis S", dia: "50.8", sound: "静粛寄り" },
    { brand: "GReddy", ja: "Revolution RS", en: "Revolution RS", dia: "60", sound: "スポーツ" },
    { brand: "BLITZ", ja: "NUR-SPEC R", en: "NUR-SPEC R", dia: "60.5", sound: "スポーティ" },
    { brand: "TEIN", ja: "Silent Travel M", en: "Silent Travel M", dia: "50.8", sound: "静粛" },
  ];

  for (const car of CARS) {
    for (const line of exhaustLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "exhaust",
          [car],
          {
            pipeDiameter: line.dia,
            material: "ステンレス",
            soundLevel: line.sound,
            weight: "約8〜12",
            tipStyle: car.slug === "gr86" || car.slug === "brz" ? "デュアル" : "シングル",
            certified: "認証モデルあり（要確認）",
          },
          `${line.en}-${car.slug}`,
        ),
      );
    }
  }

  // FR twins shared exhaust
  out.push(
    part(
      "Spoon",
      "N1 マフラー",
      "N1 Muffler",
      "exhaust",
      frPair,
      {
        pipeDiameter: "60",
        material: "ステンレス",
        soundLevel: "レース寄り",
        weight: "約9",
        tipStyle: "チタン",
        certified: "競技/公道要確認",
      },
      "n1-fr",
    ),
  );

  // --- Suspension ---
  const coilLines = [
    { brand: "TEIN", ja: "FLEX Z", en: "FLEX Z", adj: "16段（伸び側）", height: "全長調整式" },
    { brand: "TEIN", ja: "STREET ADVANCE Z", en: "STREET ADVANCE Z", adj: "固定減衰", height: "スプリング式" },
    { brand: "HKS", ja: "HIPERMAX S", en: "HIPERMAX S", adj: "伸び16段 / 縮み16段", height: "全長調整式" },
    { brand: "HKS", ja: "HIPERMAX G", en: "HIPERMAX G", adj: "固定減衰", height: "スプリング式" },
    { brand: "CUSCO", ja: "Street Zero A", en: "Street Zero A", adj: "固定減衰", height: "スプリング式" },
    { brand: "BILSTEIN", ja: "B14", en: "B14", adj: "10段（伸び/縮み）", height: "全長調整式" },
    { brand: "TANABE", ja: "SUSTEC PRO", en: "SUSTEC PRO", adj: "固定減衰", height: "スプリング式" },
    { brand: "BLITZ", ja: "DAMPER ZZ-R", en: "DAMPER ZZ-R", adj: "伸び16段 / 縮み16段", height: "全長調整式" },
  ];

  for (const car of CARS) {
    for (const line of coilLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "suspension",
          [car],
          {
            dropRangeFront: "−20〜−50",
            dropRangeRear: "−20〜−50",
            springRateFront: "2.5〜3.5",
            springRateRear: "2.0〜3.5",
            dampingAdjustment: line.adj,
            rideHeightAdjust: line.height,
            streetLegal: "要調整",
          },
          `${line.en}-sus-${car.slug}`,
        ),
      );
    }
  }

  // --- Intake ---
  const intakeLines = [
    { brand: "HKS", ja: "スーパーエアフィルター", en: "Super Air Filter", type: "エアフィルター交換" },
    { brand: "HKS", ja: "コールドエアインテーク", en: "Cold Air Intake", type: "コールドエア" },
    { brand: "GReddy", ja: "Airinx NS", en: "Airinx NS", type: "エアフィルター交換" },
    { brand: "BLITZ", ja: "SUS POWER エアフィルター", en: "SUS POWER Filter", type: "エアフィルター交換" },
    { brand: "Spoon", ja: "エアクリーナー", en: "Air Cleaner", type: "純正ボックス交換" },
    { brand: "JOYFAST", ja: "Spec-R インテーク", en: "Spec-R Intake", type: "インテークパイプ" },
  ];

  for (const car of CARS) {
    for (const line of intakeLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "intake",
          [car],
          {
            intakeType: line.type,
            filterType: "スポーツエアクリーナー",
            pipeDiameter: line.type === "コールドエア" ? "76" : "—",
            material: "アルミ/樹脂",
            streetLegal: "認証モデルあり（要確認）",
          },
          `${line.en}-int-${car.slug}`,
        ),
      );
    }
  }

  // --- Electronics ---
  const elecLines = [
    { brand: "HKS", ja: "EVC-Sol", en: "EVC-Sol", type: "ブーストコントローラー" },
    { brand: "HKS", ja: "FLASH EDITOR", en: "FLASH EDITOR", type: "ECU書き換え" },
    { brand: "GReddy", ja: "e-manage Ultimate", en: "e-manage Ultimate", type: "フューエルコントローラー" },
    { brand: "CUSCO", ja: "Defi メーターセット", en: "Defi Meter Set", type: "マルチメーター" },
    { brand: "BLITZ", ja: "Touch B.R.A.I.N.", en: "Touch B.R.A.I.N.", type: "ブーストコントローラー" },
  ];

  for (const car of CARS) {
    for (const line of elecLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "electronics",
          [car],
          {
            productType: line.type,
            features: "車種別設定要確認",
            compatibility: car.bolt,
            streetLegal: "要確認",
          },
          `${line.en}-elec-${car.slug}`,
        ),
      );
    }
  }

  // --- Cooling ---
  const coolLines = [
    { brand: "HKS", ja: "スーパーSラジエーター", en: "Super S Radiator", type: "ラジエーター" },
    { brand: "HKS", ja: "オイルクーラーキット", en: "Oil Cooler Kit", type: "オイルクーラー" },
    { brand: "GReddy", ja: "アルミラジエーター", en: "Aluminum Radiator", type: "ラジエーター" },
    { brand: "CUSCO", ja: "オイルクーラー", en: "Oil Cooler", type: "オイルクーラー" },
    { brand: "Garage DEFEND", ja: "ブレーキ冷却ダクト", en: "Brake Cooling Duct", type: "ブレーキ冷却" },
    { brand: "Garage DEFEND", ja: "アンダートレイ", en: "Under Tray", type: "アンダートレイ" },
  ];

  for (const car of CARS) {
    for (const line of coolLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "cooling",
          [car],
          {
            productType: line.type,
            coreSize: line.type.includes("ラジエーター") ? "強化コア" : "車種別",
            material: "アルミ",
            fitment: car.bolt,
            streetLegal: "要確認",
          },
          `${line.en}-cool-${car.slug}`,
        ),
      );
    }
  }

  // --- Forced induction ---
  const fiLines = [
    {
      brand: "HKS",
      ja: "GT2 ターボキット",
      en: "GT2 Turbo Kit",
      kit: "ターボ",
      turbine: "GTII",
    },
    {
      brand: "GReddy",
      ja: "TD06 ターボキット",
      en: "TD06 Turbo Kit",
      kit: "ターボ",
      turbine: "TD06SH",
    },
    {
      brand: "HKS",
      ja: "GTスーパーチャージャー",
      en: "GT Supercharger",
      kit: "スーパーチャージャー",
      turbine: "ルーツ式",
    },
    {
      brand: "GReddy",
      ja: "コンプレッサーキット",
      en: "Compressor Kit",
      kit: "スーパーチャージャー",
      turbine: "遠心式",
    },
    {
      brand: "BLITZ",
      ja: "インタークーラー",
      en: "Intercooler",
      kit: "ターボ補助",
      turbine: "前置IC",
    },
  ];

  for (const car of CARS) {
    for (const line of fiLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "forced-induction",
          [car],
          {
            kitType: line.kit,
            turboType: line.turbine,
            boostUp: "要ECU/セッティング",
            material: "アルミ/ステン",
            fitment: car.bolt,
            streetLegal: "要確認・要届出",
          },
          `${line.en}-fi-${car.slug}`,
        ),
      );
    }
  }

  // --- Engine ---
  const engLines = [
    { brand: "HKS", ja: "ピストンリング TYPE-LF", en: "Piston Ring TYPE-LF", type: "ピストンリング" },
    { brand: "Spoon", ja: "エンジンベアリング", en: "Engine Bearings", type: "ベアリング" },
    { brand: "CUSCO", ja: "LSD Type-RS", en: "LSD Type-RS", type: "LSD" },
    { brand: "GReddy", ja: "ストローカーキット", en: "Stroker Kit", type: "クランク/ピストン" },
    { brand: "TANABE", ja: "強化クラッチ", en: "Clutch Kit", type: "クラッチ" },
  ];

  for (const car of CARS) {
    for (const line of engLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "engine",
          [car],
          {
            partType: line.type,
            spec: "車種専用",
            material: "特殊鋼/鍛造",
            compatibility: car.bolt,
          },
          `${line.en}-eng-${car.slug}`,
        ),
      );
    }
  }

  // --- Oil ---
  const oilLines = [
    { brand: "MOTUL", ja: "8100 X-cess 5W-30", en: "8100 X-cess 5W-30", vis: "5W-30" },
    { brand: "MOTUL", ja: "300V Power 5W-30", en: "300V Power 5W-30", vis: "5W-30" },
    { brand: "Castrol", ja: "EDGE 5W-30", en: "EDGE 5W-30", vis: "5W-30" },
    { brand: "Pennzoil", ja: "Ultra Platinum 0W-20", en: "Ultra Platinum 0W-20", vis: "0W-20" },
    { brand: "HKS", ja: "SUPER OIL Premium", en: "SUPER OIL Premium", vis: "5W-30 / 0W-20" },
  ];

  for (const car of CARS) {
    for (const line of oilLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "oil",
          [car],
          {
            viscosity: line.vis,
            apiStandard: "SP",
            ilsac: "GF-6A",
            baseOil: "化学合成",
            volumeL: "4 / 5",
            drainInterval: "7,500〜10,000km目安",
          },
          `${line.en}-oil-${car.slug}`,
        ),
      );
    }
  }

  // --- Wheels (per car x wheel model) ---
  const wheelLines = [
    { brand: "RAYS", ja: "57CR", en: "57CR", size: "17", width: "7.5", inset: "48", w: "7.8" },
    { brand: "RAYS", ja: "TE37SL", en: "TE37SL", size: "17", width: "8.0", inset: "48", w: "7.4" },
    { brand: "ENKEI", ja: "RPF1", en: "RPF1", size: "16", width: "7.0", inset: "45", w: "6.4" },
    { brand: "ENKEI", ja: "GTC02", en: "GTC02", size: "18", width: "8.0", inset: "45", w: "8.1" },
    { brand: "SSR", ja: "GTX01", en: "GTX01", size: "17", width: "7.5", inset: "48", w: "7.5" },
    { brand: "WORK", ja: "EMOTION ZR10", en: "EMOTION ZR10", size: "17", width: "7.0", inset: "38", w: "7.2" },
    { brand: "WedsSport", ja: "TC105N", en: "TC105N", size: "18", width: "8.5", inset: "50", w: "8.2" },
    { brand: "Spoon", ja: "SW005", en: "SW005", size: "18", width: "8.0", inset: "55", w: "7.9" },
  ];

  for (const car of CARS) {
    for (const line of wheelLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "wheels",
          [car],
          {
            size: line.size,
            width: line.width,
            inset: line.inset,
            pcd: car.pcd,
            weight: line.w,
            material: "鍛造 / 鋳造",
            loadIndex: "88〜92",
          },
          `${line.en}-wh-${car.slug}`,
        ),
      );
    }
  }

  // FR pair dedicated wheels
  out.push(
    ...forCarPair(CARS[0], CARS[1], (cars) =>
      part(
        "RAYS",
        "57Xtreme",
        "57Xtreme",
        "wheels",
        cars,
        {
          size: "17",
          width: "7.5",
          inset: "48",
          pcd: "100-5H",
          weight: "7.2",
          material: "鍛造1ピース",
          loadIndex: "91",
        },
        "57xtreme-fr",
      ),
    ),
  );

  // Aero -> cooling (body aero as cooling/aero accessory)
  const aeroLines = [
    { brand: "VOLTEX", ja: "GTウィング", en: "GT Wing" },
    { brand: "INGS", ja: "フロントリップ", en: "Front Lip" },
    { brand: "CUSCO", ja: "GTウィング", en: "GT Wing" },
    { brand: "Spoon", ja: "リヤウィング", en: "Rear Wing" },
  ];

  for (const car of CARS) {
    for (const line of aeroLines) {
      out.push(
        part(
          line.brand,
          line.ja,
          line.en,
          "cooling",
          [car],
          {
            productType: "エアロ（空力）",
            coreSize: "—",
            material: "FRP / カーボン",
            fitment: car.bolt,
            streetLegal: "要確認",
          },
          `${line.en}-aero-${car.slug}`,
        ),
      );
    }
  }

  // Strut bars -> suspension
  for (const car of CARS) {
    out.push(
      part(
        "CUSCO",
        "Type-OS タワーバー",
        "Type-OS Tower Bar",
        "suspension",
        [car],
        {
          dropRangeFront: "—",
          dropRangeRear: "—",
          springRateFront: "—",
          springRateRear: "—",
          dampingAdjustment: "—",
          rideHeightAdjust: "ボディ補強",
          streetLegal: "比較的容易",
        },
        `cusco-tower-${car.slug}`,
      ),
    );
  }

  return out;
}
