export type ArticleSection =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "sources"; items: { title: string; url: string }[] };

export const articleBodies: Record<string, ArticleSection[]> = {
  "nd-roadster-tein-flex-z": [
    {
      type: "p",
      text: "NDロードスター（型式ND5RC）に車高調を入れる前に確認すべきなのは、車両側の諸元と、パーツメーカーが公開している適合表です。本記事ではTEIN FLEX ZのND5RC MT向けデータと、マツダ公表の車両寸法を整理します。当サイト独自の走行テスト数値は掲載しません。",
    },
    { type: "h2", text: "マツダ公表のNDロードスター諸元" },
    {
      type: "p",
      text: "マツダの主要諸元表（2020年3月版）では、寸法は全長3,915mm×全幅1,735mm×全高1,235mm、ホイールベース2,310mm、トレッド（前/後）1,495mm/1,505mm、最低地上高140mm（※1）です。FRレイアウトで、乗車定員は2名と記載されています。",
    },
    { type: "h2", text: "TEIN FLEX Zの製品仕様" },
    {
      type: "p",
      text: "TEINの製品ページによると、FLEX Zは16段の伸び/縮み同時減衰力調整機構と全長調整式車高調整を備えたダンパーキットです。減衰力は調整ダイヤルで変更し、0段が最も減衰力が高く、16段が最も低い設定と説明されています。",
    },
    { type: "h2", text: "ND5RC MT向け適合データ（TEIN適合表）" },
    {
      type: "p",
      text: "TEINの適合検索結果（ND5RC・MT車・2015.06–2021.12）では、基準車高（純正比）がフロント-40mm、リア-35mmと記載されています。車高調整範囲（純正比）は、フロント-50mm～-30mm、リア-45mm～-25mmです。基準スプリングレートは、フロント49.0N/mm（5.0kgf/mm）、リア29.4N/mm（3.0kgf/mm）です。",
    },
    {
      type: "ul",
      items: [
        "適合表備考：RS、NR-Aは適合未確認（TEIN適合表より）",
        "減衰力調整：有（適合表）",
        "全長調整：有（適合表）",
      ],
    },
    { type: "h2", text: "選定時の実務ポイント" },
    {
      type: "p",
      text: "車高を下げる場合、メーカー適合表の走行可能範囲内か、タイヤ・ホイール変更の有無を必ず確認してください。TEIN適合表の備考にあるとおり、グレードによって適合が異なるため、年式・型式・ミッションを個別に照合する必要があります。",
    },
    {
      type: "sources",
      items: [
        {
          title: "マツダ ロードスター 主要諸元表（PDF・2020年3月版）",
          url: "https://www.mazda.co.jp/globalassets/assets/cars/roadster/common/pdf/roadster_specification_202003.pdf",
        },
        {
          title: "TEIN FLEX Z 製品ページ",
          url: "https://www.tein.co.jp/products/flex_z/",
        },
        {
          title: "TEIN 適合表：マツダ ロードスター ND5RC / FLEX Z",
          url: "https://www.tein.co.jp/srch/jps_search.php?carmodel=ROADSTER&genuine=0&item=FLEXZ&maker=MAZDA&restype=1&srchfrwd=nd5rc",
        },
        {
          title: "TEIN 減衰力調整の説明",
          url: "https://www.tein.co.jp/question/gensui/",
        },
      ],
    },
  ],

  "gr86-hks-hipermax-s": [
    {
      type: "p",
      text: "GR86（ZN8）の車高調を検討する際、HKS HIPERMAX Sは全長調整式かつ減衰力30段調整に対応する選択肢のひとつです。本記事ではHKSが公開している製品データベースの数値のみを整理し、体感評価や当サイト独自の計測値は掲載しません。",
    },
    { type: "h2", text: "GR86の純正足回り・タイヤ（トヨタ公表値）" },
    {
      type: "p",
      text: "トヨタ GAZOOのカタログ情報（GR86 SZ・2024年8月～2025年8月）では、サスペンション形式は前：マクファーソンストラット式コイルスプリング、後：ダブルウィッシュボーン式コイルスプリング。タイヤサイズ（前/後）は215/45R17、最小回転半径5.4mと記載されています。",
    },
    { type: "h2", text: "HIPERMAX Sの基本仕様（HKS製品DB）" },
    {
      type: "ul",
      items: [
        "製品コード：80300-AT027（21/10-）",
        "減衰力調整：前後30段",
        "全長調整：前後対応",
        "アッパーマウント：前ピロ / 後ゴム",
        "ダンパー形式：前倒立 / 後正立",
        "リアヘルパースプリング：19.8N/mm",
      ],
    },
    { type: "h2", text: "車高データ（HKS製品DB・路面～フェンダーアーチ）" },
    {
      type: "p",
      text: "HKS製品データベース（80300-AT027）では、出荷時車高はフロント644mm（純正比-26mm）、リア647mm（純正比-28mm）が参考値として掲載されています。走行可能上限～下限（純正比）は、フロント0～-56mm、リア0～-61mmです。",
    },
    {
      type: "p",
      text: "HKSは「データは車両の個体差・組み立て条件により変化します」「タイヤ・ホイールサイズ等の変更によっては走行可能範囲が変わる場合がある」と注記しています。保安基準適合外となる下限値での使用には注意が必要です。",
    },
    { type: "h2", text: "価格・保証（HKS GR86パーツ一覧）" },
    {
      type: "p",
      text: "HKSのGR86パーツ一覧では、80330-AT027P（フロントピロアッパーマウント仕様）の希望小売価格は291,500円（税込）と記載されています。製品DB上の保証は3年6万km（製品ページ記載）です。",
    },
    {
      type: "sources",
      items: [
        {
          title: "トヨタ GAZOO：GR86 SZ カタログ",
          url: "https://gazoo.com/catalog/maker/TOYOTA/GR86/202110/10154091/",
        },
        {
          title: "HKS HIPERMAX S：GR86（80300-AT027）製品DB",
          url: "https://www.hks-power.co.jp/product_db/hipermax/db/29849",
        },
        {
          title: "HKS GR86 パーツ一覧",
          url: "https://www.hks-power.co.jp/pickup-car/gr_86/index.html",
        },
      ],
    },
  ],

  "gr86-factory-wheel-spec": [
    {
      type: "p",
      text: "GR86のホイールカスタムは、純正装着サイズの確認から始めるのが基本です。本記事ではトヨタが公表するタイヤサイズと、公開されている工場装着ホイール情報を整理します。フェンダーとのクリアランスや「何mm下げれば入るか」といった当サイト独自の計測値は、根拠データがないため掲載しません。",
    },
    { type: "h2", text: "GR86の純正タイヤサイズ" },
    {
      type: "p",
      text: "トヨタ GAZOOのGR86 SZカタログでは、タイヤサイズ（前/後）ともに215/45R17です。全長×全幅×全高は4,265×1,775×1,310mm、トレッド（前/後）は1,520/1,550mm、ホイールベース2,575mmと記載されています。",
    },
    { type: "h2", text: "工場装着ホイールの確認方法" },
    {
      type: "p",
      text: "トヨタ自動車のFAQ「GR86工場装着タイヤ・ホイールサイズを教えて」では、詳細はPDF資料の参照が案内されています。グレード・年式によって設定が異なる可能性があるため、自身の車両の型式と登録年月を照合して確認してください。",
    },
    { type: "h2", text: "インチアップ検討時のチェック項目" },
    {
      type: "ul",
      items: [
        "純正タイヤ外径と後付けタイヤ外径の差（メーカー公表値で比較）",
        "ホイール幅・インチ・オフセット・PCD・ハブ径が車両に適合するか",
        "車高変更（ローダウン/車高調）の有無とフェンダー・内側の干渉",
        "保安基準および自動車検査登録の要件",
      ],
    },
    {
      type: "p",
      text: "上記は一般的な確認フローです。特定のホイール銘柄がGR86に「確実に干渉しない」と断言できるデータがない場合、当サイトではその組み合わせを推奨しません。装着前に専門店での実車確認を推奨します。",
    },
    {
      type: "sources",
      items: [
        {
          title: "トヨタ GAZOO：GR86 SZ カタログ",
          url: "https://gazoo.com/catalog/maker/TOYOTA/GR86/202110/10154091/",
        },
        {
          title: "トヨタFAQ：GR86 工場装着タイヤ・ホイールサイズ",
          url: "https://toyota.jp/faq/show/10301.html",
        },
        {
          title: "トヨタ GR86 仕様・諸元",
          url: "https://toyota.jp/gr86/specification/index.html",
        },
      ],
    },
  ],

  "gr86-hks-legamax-premium": [
    {
      type: "p",
      text: "GR86（ZN8）のマフラー交換では、保安基準適合と装着範囲の確認が最優先です。本記事ではHKS Legamax Premium（32018-AF018）の取扱説明書および製品情報に記載された事実のみを整理します。音量の体感比較やパワーアップ数値は、当サイトで検証していないため掲載しません。",
    },
    { type: "h2", text: "製品概要" },
    {
      type: "ul",
      items: [
        "製品名称：LEGAMAX Premium",
        "製品番号：32018-AF018",
        "性能等確認済表示：JQR10211134",
        "対象車両：トヨタ GR86 / スバル BRZ",
        "車両型式：3BA-ZN8 / 3BA-ZD8",
        "エンジン型式：FA24",
      ],
    },
    { type: "h2", text: "保安基準・認証について" },
    {
      type: "p",
      text: "HKS取扱説明書（32018-AF018）によると、本製品は道路運送車両法保安基準について、国土交通省の「マフラー事前認証制度」に基づき認証機関（株式会社JQR）の確認を受けた認証品です。記載車両に本製品システムのみを装着した場合、改造申請等の事前手続きは不要と説明されています。",
    },
    { type: "h2", text: "装着構成と地上高" },
    {
      type: "p",
      text: "同取扱説明書では、Legamax Premiumは純正中間パイプを使用するメインマフラー交換タイプです。製品装着後の最低地上高は、ホイールベース間・トレッド間ともに約122mm（純正中間パイプ使用時）と記載されています。",
    },
    { type: "h2", text: "適合年式の注意" },
    {
      type: "p",
      text: "取扱説明書には「適合車両の年式は2021年12月まで。2022年1月以降に登録された車両への適合は販売店に問い合わせ」と記載されています。型式3BA-ZN8（2021/10～）のうち、登録時期によって適合可否が変わる可能性があるため、購入前に必ず確認してください。",
    },
    { type: "h2", text: "価格（HKS GR86パーツ一覧）" },
    {
      type: "p",
      text: "HKS GR86パーツ一覧では、32018-AF018（メインマフラー）の希望小売価格は140,800円（税込）と記載されています。",
    },
    {
      type: "sources",
      items: [
        {
          title: "HKS Legamax Premium 取扱説明書（32018-AF018 PDF）",
          url: "https://www.hks-power.co.jp/product_search/product/download/4831/ja/32018-AF018.pdf",
        },
        {
          title: "HKS GR86 パーツ一覧",
          url: "https://www.hks-power.co.jp/pickup-car/gr_86/index.html",
        },
        {
          title: "株式会社JQR（性能等確認済表示の公開先）",
          url: "https://www.jqr.jp/",
        },
      ],
    },
  ],

  "nd-roadster-custom-base": [
    {
      type: "p",
      text: "NDロードスターは軽量FRスポーツとしてカスタムの定番車種ですが、カスタム記事で数字を扱う際はメーカー公表値に立ち返ることが重要です。本記事ではマツダが公開する主要諸元のみを整理し、推測や未検証のチューニング効果は記載しません。",
    },
    { type: "h2", text: "ボディ寸法・重量（マツダ主要諸元表）" },
    {
      type: "ul",
      items: [
        "全長×全幅×全高：3,915×1,735×1,235mm",
        "ホイールベース：2,310mm",
        "トレッド（前/後）：1,495/1,505mm",
        "最低地上高：140mm（※1）",
        "室内寸法（長×幅×高）：940×1,425×1,055mm",
      ],
    },
    { type: "h2", text: "パワートレイン・駆動（同資料）" },
    {
      type: "p",
      text: "主要諸元表（2020年3月版）のSKYACTIV-G 1.5（P5-VP型）では、最高出力は97kW（132PS）/7,000rpm、最大トルクは152N・m（15.5kgf・m）/4,500rpmと記載されています。サスペンション形式は前：ダブルウィッシュボーン式、後：マルチリンク式、駆動方式はFRです。",
    },
    { type: "h2", text: "カスタムジャンルとの関連" },
    {
      type: "p",
      text: "NDは短ホイールベース（2,310mm）かつFRのため、車高調ではメーカー適合表の干渉範囲確認が必須です。ホイールではトレッド幅とフェンダー形状が選定の前提になり、マフラーは保安基準適合品の認証情報確認が先決です。いずれも「一般的に人気」という理由だけで銘柄を決めず、車種・型式・年式に合わせた公式データを参照してください。",
    },
    {
      type: "sources",
      items: [
        {
          title: "マツダ ロードスター 主要諸元表（PDF・2020年3月版）",
          url: "https://www.mazda.co.jp/globalassets/assets/cars/roadster/common/pdf/roadster_specification_202003.pdf",
        },
        {
          title: "マツダ ROADSTER 公式サイト",
          url: "https://www.mazda.co.jp/cars/passenger/roadster/",
        },
      ],
    },
  ],
};
