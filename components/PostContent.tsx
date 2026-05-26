export function PostContent({ content }: { content: string }) {
  const paragraphs = content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6 text-base leading-[1.9]">
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="whitespace-pre-wrap text-muted">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
