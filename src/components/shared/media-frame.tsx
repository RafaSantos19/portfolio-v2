import Image from "next/image";
import type { ContentImage } from "@/content/types";
import { cn } from "@/lib/utils";

export function MediaFrame({ label, image, portrait = false, badge, loading = "lazy", className = "" }: {
  label: string;
  image?: ContentImage | null;
  portrait?: boolean;
  badge?: string;
  loading?: "eager" | "lazy";
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-video overflow-hidden border border-line-strong bg-[var(--placeholder-bg)]", portrait && "aspect-[3/4]", className)}>
      {image ? <Image className={image.fit === "contain" ? "object-contain p-4" : "object-cover"} src={image.src} alt={image.alt} loading={loading} fill sizes={portrait ? "(max-width: 800px) 85vw, 35vw" : "(max-width: 800px) 100vw, 75vw"} /> : (
        <div className="grid h-full place-items-center bg-[radial-gradient(var(--placeholder-dot)_1px,transparent_1px)] bg-[length:14px_14px] p-8 text-center font-mono text-sm text-muted-foreground"><span className="bg-[var(--placeholder-bg)] px-3 py-2">{label}</span></div>
      )}
      {badge && <span className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] border border-line-strong bg-surface px-3 py-1 font-mono text-sm text-foreground">{badge}</span>}
    </div>
  );
}
