import type { ArticleSection } from "@/lib/article-bodies";

export function ArticleBody({ sections }: { sections: ArticleSection[] }) {
  return (
    <div className="article-body space-y-6 text-base leading-[1.9] text-zinc-300">
      {sections.map((section, index) => {
        switch (section.type) {
          case "h2":
            return (
              <h2
                key={index}
                className="border-l-4 border-accent pl-4 text-xl font-bold text-foreground sm:text-2xl"
              >
                {section.text}
              </h2>
            );
          case "p":
            return (
              <p key={index} className="text-muted">
                {section.text}
              </p>
            );
          case "ul":
            return (
              <ul
                key={index}
                className="list-disc space-y-2 pl-6 text-muted marker:text-accent"
              >
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "sources":
            return (
              <aside
                key={index}
                aria-label="引用・参考"
                className="mt-10 rounded-xl border border-border bg-surface p-6"
              >
                <h2 className="mb-4 text-lg font-bold text-foreground">
                  引用・参考
                </h2>
                <ul className="space-y-3">
                  {section.items.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-accent transition-colors hover:text-red-400 hover:underline"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
