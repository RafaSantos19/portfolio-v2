import { MailIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

// Marcas em SVG local para não adicionar uma biblioteca de ícones ao projeto.
function GithubIcon() {
  return <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297a12 12 0 0 0-3.793 23.386c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.466-1.333-5.466-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 0 1 6.006 0c2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.805 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12 12 0 0 0 12 .297" />
  </svg>;
}

function LinkedinIcon() {
  return <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.204V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.603 0 4.27 2.37 4.27 5.455v6.286zM5.337 7.433a1.977 1.977 0 1 1 0-3.955 1.977 1.977 0 0 1 0 3.955zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>;
}

function EmailIcon() {
  return <MailIcon className="size-4 shrink-0" aria-hidden="true" />;
}

export function SocialLinks({ label, className }: { label: string; className?: string }) {
  const links = [
    { label: "GitHub", href: siteConfig.social.github, Icon: GithubIcon },
    { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedinIcon },
    { label: "Email", href: siteConfig.social.email ? `mailto:${siteConfig.social.email}` : null, Icon: EmailIcon },
  ].filter((link) => link.href !== null);
  if (!links.length) return null;
  return <nav className={cn("flex flex-wrap gap-6 font-mono text-sm", className)} aria-label={label}>
    {links.map((link) => <a key={link.label} href={link.href ?? undefined}
      className="relative inline-flex min-h-11 items-center gap-2 py-1 no-underline transition-[color,transform] duration-[var(--motion-normal)] ease-[var(--motion-ease)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[var(--motion-normal)] after:ease-[var(--motion-ease)] after:content-[''] hover:-translate-y-0.5 hover:text-[var(--text-accent)] hover:after:scale-x-100 focus-visible:-translate-y-0.5 focus-visible:text-[var(--text-accent)] focus-visible:after:scale-x-100 motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0">
      <link.Icon />
      {link.label}
    </a>)}
  </nav>;
}
