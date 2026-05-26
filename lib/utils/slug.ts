export function generatePostSlug(title: string): string {
  const normalized = title
    .trim()
    .replace(/[\s\u3000]+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .slice(0, 48);

  return `${normalized || "post"}-${Date.now().toString(36)}`;
}
