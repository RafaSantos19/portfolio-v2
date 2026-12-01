import Image from "next/image";
import type { ContentImage } from "@/content/types";
import styles from "./media-frame.module.css";

export function MediaFrame({ label, image, portrait = false, badge, loading = "lazy" }: {
  label: string;
  image?: ContentImage | null;
  portrait?: boolean;
  badge?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div className={`${styles.frame} ${portrait ? styles.portrait : ""} ${image?.fit === "contain" ? styles.contain : ""}`}>
      {image ? <Image src={image.src} alt={image.alt} loading={loading} fill sizes={portrait ? "(max-width: 800px) 85vw, 35vw" : "(max-width: 800px) 100vw, 75vw"} /> : (
        <div className={styles.placeholder}><span>{label}</span></div>
      )}
      {badge && <span className={styles.badge}>{badge}</span>}
    </div>
  );
}
