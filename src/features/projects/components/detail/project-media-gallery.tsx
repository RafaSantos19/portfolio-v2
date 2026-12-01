"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { ProjectMedia } from "../../types";
import type { ProjectDetailLabels } from "@/content/projects/details/labels";
import styles from "./project-detail.module.css";

export function ProjectMediaGallery({ items, labels }: { items: ProjectMedia[]; labels: ProjectDetailLabels }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  if (!items.length) return null;

  function select(index: number) {
    const element = track.current;
    if (!element) return;
    element.scrollTo({ left: index * element.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section className={styles.gallery} aria-label={labels.media}>
      <div ref={track} id={id} className={styles.track} tabIndex={items.length > 1 ? 0 : undefined}
        aria-label={labels.media}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowLeft") { event.preventDefault(); select(Math.max(0, active - 1)); }
          if (event.key === "ArrowRight") { event.preventDefault(); select(Math.min(items.length - 1, active + 1)); }
        }}
        onScroll={() => {
          const element = track.current;
          if (!element) return;
          const index = Math.max(0, Math.min(items.length - 1, Math.round(element.scrollLeft / element.clientWidth)));
          setActive(index);
          element.querySelectorAll("video").forEach((video) => {
            if (video.closest("figure")?.dataset.index !== String(index)) video.pause();
          });
        }}>
        {items.map((item, index) => <figure key={item.id} className={styles.slide} data-index={index} inert={index !== active}>
          <div className={styles.media}>
            {item.type === "image" ? (
              <Image src={item.src} alt={item.alt} fill loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 800px) 100vw, 75rem" style={{ objectFit: item.fit ?? "contain" }} />
            ) : index === active ? (
              <video key={item.id} controls playsInline preload="metadata" poster={item.poster} aria-label={item.title}>
                <source src={item.src} />
                {item.tracks?.map((caption) => <track key={caption.srcLang} kind="captions" src={caption.src} srcLang={caption.srcLang} label={caption.label} />)}
              </video>
            ) : null}
          </div>
          {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
        </figure>)}
      </div>
      {items.length > 1 && <div className={styles.galleryControls}>
        <button type="button" onClick={() => select(active - 1)} disabled={active === 0} aria-controls={id}>{labels.previous}</button>
        <div className={styles.pagination}>
          {items.map((item, index) => <button key={item.id} type="button" onClick={() => select(index)} aria-controls={id}
            aria-label={`${labels.slide} ${index + 1}`} aria-current={index === active ? "true" : undefined}>{index + 1}</button>)}
        </div>
        <button type="button" onClick={() => select(active + 1)} disabled={active === items.length - 1} aria-controls={id}>{labels.next}</button>
        <span className={styles.srOnly} role="status">{active + 1} / {items.length}</span>
      </div>}
    </section>
  );
}
