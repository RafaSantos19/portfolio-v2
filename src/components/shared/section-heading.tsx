import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeading({ title, id, aside, link }: {
  title: string;
  id?: string;
  aside?: ReactNode;
  link?: { href: string; label: string };
}) {
  return (
    <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-t border-foreground pt-6">
      <h2 className="text-[length:var(--display-sm)] leading-[1.08] font-semibold tracking-[-.035em]" id={id}>{title}</h2>
      {link ? <Link className="font-mono text-sm underline-offset-[6px] hover:text-[var(--text-accent)]" href={link.href}>{link.label}</Link> : aside && <span className="font-mono text-sm text-muted-foreground">{aside}</span>}
    </div>
  );
}
