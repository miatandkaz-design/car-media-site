import Image from "next/image";

type PartThumbnailProps = {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg";
};

export function PartThumbnail({ src, alt, size = "sm" }: PartThumbnailProps) {
  const dim =
    size === "lg" ? "h-48 w-full max-w-md" : size === "md" ? "h-24 w-24" : "h-14 w-14";

  return (
    <div
      className={`relative ${dim} shrink-0 overflow-hidden rounded-lg border border-border bg-background`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain p-0.5"
        sizes={size === "lg" ? "448px" : size === "md" ? "96px" : "56px"}
      />
    </div>
  );
}
