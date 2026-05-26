import type { Locale } from "./types";

export type Dictionary = {
  site: {
    tagline: string;
    description: string;
  };
  nav: {
    parts: string;
    compare: string;
    cars: string;
    categories: string;
    manufacturers: string;
    admin: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroCta: string;
    heroCompare: string;
    statsParts: string;
    statsCategories: string;
    statsCars: string;
    browseByCategory: string;
    browseByCar: string;
    browseByBrand: string;
    compareGuideTitle: string;
    compareGuideSteps: string[];
    comingSoon: string;
  };
  carSite: {
    hubTitle: string;
    hubSubtitle: string;
    browseCategories: string;
    brandsDescription: string;
    brandsIntro: string;
    brandsPageTitle: string;
    emptyCategory: string;
    compareGuideTitle: string;
    compareGuideSteps: string[];
    oemCatalogTitle: string;
    oemCatalogSubtitle: string;
    oemProductCount: string;
    oemViewAll: string;
    oemViewAllCatalog: string;
    oemOfficialPageTitle: string;
    oemOfficialPageSubtitle: string;
    oemFilterAll: string;
    oemSearchLabel: string;
    oemSearchPlaceholder: string;
    oemShowingCount: string;
    oemEmpty: string;
    oemNoImage: string;
  };
  feedback: {
    title: string;
    description: string;
    messageLabel: string;
    placeholder: string;
    submit: string;
    sending: string;
  };
  parts: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterBrand: string;
    filterCar: string;
    filterCategory: string;
    all: string;
    results: string;
    noResults: string;
    addCompare: string;
    inCompare: string;
    viewCompare: string;
    sourceNote: string;
    beforeSearch: string;
    searchHint: string;
    carRequired: string;
    selectCar: string;
    categoryHint: string;
  };
  productSearch: {
    title: string;
    subtitle: string;
    searchHint: string;
    keywordLabel: string;
    keywordPlaceholder: string;
    filterMaker: string;
    filterCar: string;
    filterBrand: string;
    filterCategory: string;
    all: string;
    searchButton: string;
    resetButton: string;
    resultsSuffix: string;
    noResults: string;
    noImage: string;
    viewProduct: string;
    universalFit: string;
    sourceNote: string;
    pageLabel: string;
    prevPage: string;
    nextPage: string;
    paginationLabel: string;
  };
  compare: {
    title: string;
    subtitle: string;
    empty: string;
    backToCatalog: string;
    remove: string;
    clearAll: string;
    spec: string;
    maxItems: string;
  };
  partDetail: {
    specs: string;
    externalLinks: string;
    brandSite: string;
    productPage: string;
    noExternalLinks: string;
    backToCategory: string;
  };
  table: {
    partName: string;
    brand: string;
    manufacturerWarranty: string;
    category: string;
    car: string;
    actions: string;
  };
  language: {
    label: string;
    ja: string;
    en: string;
  };
};

const ja: Dictionary = {
  site: {
    tagline: "パーツ性能データベース",
    description:
      "国産スポーツカー向けカスタムパーツの性能を表形式で比較。車種・カテゴリ・パーツメーカーで絞り込み検索。",
  },
  nav: {
    parts: "パーツ一覧",
    compare: "比較",
    cars: "車種",
    categories: "カテゴリ",
    manufacturers: "ブランド・ショップ",
    admin: "管理",
  },
  home: {
    heroTitle: "車種を選んで、パーツを比較する",
    heroSubtitle:
      "車種ごとの専用サイトで、カテゴリ別に性能スペックを一覧・比較できます。まずはお使いの車種を選んでください。",
    heroCta: "パーツを探す",
    heroCompare: "比較ページへ",
    comingSoon: "準備中",
    statsParts: "掲載パーツ",
    statsCategories: "カテゴリ",
    statsCars: "対応車種",
    browseByCategory: "カテゴリから探す",
    browseByCar: "車種から探す",
    browseByBrand: "パーツメーカー・ショップから探す",
    compareGuideTitle: "パーツ比較の使い方",
    compareGuideSteps: [
      "パーツ一覧で車種を選び「検索」を押す",
      "気になるパーツの「比較に追加」をクリック（最大4件）",
      "画面上部またはフッターの「比較を見る」から比較ページへ",
      "スペックを横並びで確認し、最適なパーツを選ぶ",
    ],
  },
  carSite: {
    hubTitle: "カテゴリから探す",
    hubSubtitle: "比較したいジャンルを選ぶと、NDロードスター向けパーツの性能表が表示されます。",
    browseCategories: "カテゴリ",
    brandsDescription: "掲載ブランド・ショップの公式サイトへ",
    brandsIntro: "NDロードスター向けパーツを扱うメーカー・ショップ一覧です。",
    brandsPageTitle: "メーカー一覧",
    emptyCategory: "このカテゴリの掲載パーツはまだありません。",
    compareGuideTitle: "比較の使い方",
    compareGuideSteps: [
      "各カテゴリページで気になるパーツの「比較に追加」をクリック（最大4件）",
      "画面上部の「比較を見る」から比較ページへ",
      "スペックを横並びで確認する",
    ],
    oemCatalogTitle: "メーカー公式アクセサリー",
    oemCatalogSubtitle:
      "AutoExe・マツダ公式サイトから取得したNDロードスター向け商品（{date} 更新）",
    oemProductCount: "全 {count} 件",
    oemViewAll: "すべて見る →",
    oemViewAllCatalog: "公式アクセサリー一覧へ",
    oemOfficialPageTitle: "公式アクセサリー一覧",
    oemOfficialPageSubtitle:
      "各商品のリンク先はメーカー公式サイトです。価格・適合は公式情報をご確認ください。",
    oemFilterAll: "すべて",
    oemSearchLabel: "商品名で検索",
    oemSearchPlaceholder: "商品名で絞り込み…",
    oemShowingCount: "{shown} / {total} 件を表示",
    oemEmpty: "該当する商品がありません。",
    oemNoImage: "画像なし",
  },
  feedback: {
    title: "ご要望・リクエスト",
    description:
      "掲載してほしいパーツや改善のご希望をお送りください。管理画面で確認し、対応状況を管理します。",
    messageLabel: "要望内容",
    placeholder: "例：GR86 向けのホイールをもっと追加してほしい、〇〇のスペック項目を載せてほしい など",
    submit: "要望を送信",
    sending: "送信中…",
  },
  parts: {
    title: "パーツカタログ",
    subtitle: "性能スペックを表形式で一覧・検索",
    searchPlaceholder: "ブランド名・製品名・スペックで検索…",
    filterBrand: "ブランド・ショップ",
    filterCar: "車種",
    filterCategory: "カテゴリ",
    all: "すべて",
    results: "件のパーツ",
    noResults: "条件に一致するパーツがありません。フィルターまたはキーワードを変更してください。",
    addCompare: "比較に追加",
    inCompare: "比較中",
    viewCompare: "比較を見る",
    sourceNote:
      "数値は各メーカー公表・適合表を参考にした代表値です。年式・グレードにより異なる場合があります。",
    beforeSearch: "車種を選択して「検索」を押すと、対応パーツが表示されます。",
    searchHint: "※ 車種は必須です。選択した車種に対応しないパーツは表示されません。",
    carRequired: "車種を選択してください。",
    selectCar: "車種を選択",
    categoryHint: "カテゴリを選択すると、性能スペックの列が表示されます。",
  },
  productSearch: {
    title: "パーツ検索",
    subtitle:
      "掲載商品（マツダ公式・AutoExe・HKS など）を車種・メーカー・カテゴリ・キーワードで絞り込みます。",
    searchHint: "条件を選んで「検索」を押すか、キーワードのみで検索できます。",
    keywordLabel: "キーワード",
    keywordPlaceholder: "商品名で検索…",
    filterMaker: "自動車メーカー",
    filterCar: "車種",
    filterBrand: "パーツメーカー",
    filterCategory: "カテゴリ",
    all: "すべて",
    searchButton: "検索",
    resetButton: "条件をクリア",
    resultsSuffix: " 件",
    noResults: "条件に一致する商品がありません。",
    noImage: "画像なし",
    viewProduct: "公式ページを見る",
    universalFit: "車種共通",
    sourceNote:
      "リンク先は各メーカー公式サイトです。価格・適合は公式情報をご確認ください。",
    pageLabel: "ページ",
    prevPage: "前へ",
    nextPage: "次へ",
    paginationLabel: "ページネーション",
  },
  compare: {
    title: "パーツ比較",
    subtitle: "選択したパーツの性能を横並びで確認",
    empty: "比較するパーツがまだありません。パーツ一覧から「比較に追加」を押してください。",
    backToCatalog: "パーツ一覧へ戻る",
    remove: "外す",
    clearAll: "すべてクリア",
    spec: "スペック項目",
    maxItems: "比較は最大4件までです",
  },
  partDetail: {
    specs: "性能スペック",
    externalLinks: "メーカーサイト",
    brandSite: "ブランド公式サイト",
    productPage: "製品ページを見る",
    noExternalLinks: "外部リンクはまだ登録されていません。",
    backToCategory: "カテゴリ一覧へ戻る",
  },
  table: {
    partName: "製品名",
    brand: "ブランド",
    manufacturerWarranty: "メーカー保証",
    category: "カテゴリ",
    car: "対応車種",
    actions: "操作",
  },
  language: {
    label: "言語",
    ja: "日本語",
    en: "English",
  },
};

const en: Dictionary = {
  site: {
    tagline: "Parts Performance Database",
    description:
      "Compare aftermarket parts specs for Japanese sports cars. Filter by car, category, and parts brand.",
  },
  nav: {
    parts: "Parts",
    compare: "Compare",
    cars: "Cars",
    categories: "Categories",
    manufacturers: "Brands & shops",
    admin: "Admin",
  },
  home: {
    heroTitle: "Choose your car to compare parts",
    heroSubtitle:
      "Each car has its own site to browse and compare parts by category. Select your model to get started.",
    heroCta: "Browse parts",
    heroCompare: "Open compare",
    comingSoon: "Coming soon",
    statsParts: "Parts listed",
    statsCategories: "Categories",
    statsCars: "Car models",
    browseByCategory: "Browse by category",
    browseByCar: "Browse by car",
    browseByBrand: "Browse by brand or shop",
    compareGuideTitle: "How to compare parts",
    compareGuideSteps: [
      "Select your car model on the parts page and click Search",
      "Click “Add to compare” on parts you like (up to 4)",
      "Open the compare page from the link at the top",
      "Review specs side by side and pick the best fit",
    ],
  },
  carSite: {
    hubTitle: "Browse by category",
    hubSubtitle:
      "Pick a category to see a performance table of parts for this car.",
    browseCategories: "Categories",
    brandsDescription: "Official sites of listed brands and shops",
    brandsIntro: "Brands and shops with parts for this car model.",
    brandsPageTitle: "Brands",
    emptyCategory: "No parts in this category yet.",
    compareGuideTitle: "How to compare",
    compareGuideSteps: [
      "Click “Add to compare” on parts you like (up to 4)",
      "Open “View compare” at the top",
      "Review specs side by side",
    ],
    oemCatalogTitle: "Official accessories",
    oemCatalogSubtitle:
      "ND Roadster products from AutoExe and Mazda official sites (updated {date})",
    oemProductCount: "{count} items",
    oemViewAll: "View all →",
    oemViewAllCatalog: "Full official catalog",
    oemOfficialPageTitle: "Official accessories",
    oemOfficialPageSubtitle:
      "Links go to manufacturer websites. Check official pages for price and fitment.",
    oemFilterAll: "All",
    oemSearchLabel: "Search by name",
    oemSearchPlaceholder: "Filter by product name…",
    oemShowingCount: "Showing {shown} of {total}",
    oemEmpty: "No products match your filters.",
    oemNoImage: "No image",
  },
  feedback: {
    title: "Requests & feedback",
    description:
      "Tell us which parts to add or how we can improve. We track responses in the admin panel.",
    messageLabel: "Your message",
    placeholder: "e.g. Add more GR86 wheels, include spec field for …",
    submit: "Send request",
    sending: "Sending…",
  },
  parts: {
    title: "Parts catalog",
    subtitle: "Search and filter performance specs in table view",
    searchPlaceholder: "Search brand, product, specs…",
    filterBrand: "Brand or shop",
    filterCar: "Car model",
    filterCategory: "Category",
    all: "All",
    results: "parts found",
    noResults: "No parts match your filters. Try different keywords or filters.",
    addCompare: "Add to compare",
    inCompare: "In compare",
    viewCompare: "View compare",
    sourceNote:
      "Values are representative figures from manufacturer data. Fitment varies by year and trim.",
    beforeSearch: "Select a car model and click Search to see compatible parts.",
    searchHint: "Car model is required. Parts not fitted to your car are hidden.",
    carRequired: "Please select a car model.",
    selectCar: "Select car",
    categoryHint: "Select a category to show detailed performance columns.",
  },
  productSearch: {
    title: "Parts search",
    subtitle:
      "Search listed products (Mazda OEM, AutoExe, HKS, etc.) by car, maker, category, or keyword.",
    searchHint: "Choose filters and search, or enter a keyword only.",
    keywordLabel: "Keyword",
    keywordPlaceholder: "Search by product name…",
    filterMaker: "Car maker",
    filterCar: "Car model",
    filterBrand: "Parts brand",
    filterCategory: "Category",
    all: "All",
    searchButton: "Search",
    resetButton: "Clear filters",
    resultsSuffix: " items",
    noResults: "No products match your filters.",
    noImage: "No image",
    viewProduct: "View official page",
    universalFit: "Universal",
    sourceNote:
      "Links open manufacturer websites. Check official pages for price and fitment.",
    pageLabel: "Page",
    prevPage: "Previous",
    nextPage: "Next",
    paginationLabel: "Pagination",
  },
  compare: {
    title: "Compare parts",
    subtitle: "Side-by-side performance comparison",
    empty: "No parts selected. Add items from the catalog using “Add to compare”.",
    backToCatalog: "Back to catalog",
    remove: "Remove",
    clearAll: "Clear all",
    spec: "Specification",
    maxItems: "You can compare up to 4 parts",
  },
  partDetail: {
    specs: "Performance specs",
    externalLinks: "Manufacturer links",
    brandSite: "Brand official site",
    productPage: "View product page",
    noExternalLinks: "No external links registered yet.",
    backToCategory: "Back to category",
  },
  table: {
    partName: "Product",
    brand: "Brand",
    manufacturerWarranty: "Manufacturer warranty",
    category: "Category",
    car: "Fitment",
    actions: "Actions",
  },
  language: {
    label: "Language",
    ja: "日本語",
    en: "English",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "en" ? en : ja;
}
