import { getSiteStats } from "@/lib/site-stats";

export function AdminStats() {
  const stats = getSiteStats();

  const items = [
    { label: "掲載パーツ", value: stats.partsCount },
    { label: "カテゴリ", value: stats.categoriesCount },
    { label: "対応車種", value: stats.carModelsCount },
    { label: "ブランド・ショップ", value: stats.brandsCount },
  ];

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <h2 className="text-lg font-bold text-foreground">サイト統計</h2>
      <p className="mt-1 text-xs text-muted">公開ページには表示されません（管理画面のみ）</p>

      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-border bg-background/50 px-4 py-4"
          >
            <dt className="text-xs font-medium text-muted">{item.label}</dt>
            <dd className="mt-1 text-2xl font-bold text-foreground">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
