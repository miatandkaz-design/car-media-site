type SectionHeadingProps = {
  id?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export function SectionHeading({
  id,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {id && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Section
          </p>
        )}
        <h2 id={id} className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
