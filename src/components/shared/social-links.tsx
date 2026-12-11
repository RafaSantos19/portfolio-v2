import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SocialLinks({ label, className }: { label: string; className?: string }) {
  const links = [
    { label: "GitHub", href: siteConfig.social.github },
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "Email", href: siteConfig.social.email ? `mailto:${siteConfig.social.email}` : null },
  ].filter((link): link is { label: string; href: string } => link.href !== null);
  if (!links.length) return null;
  return <nav className={cn("flex flex-wrap gap-6 font-mono text-sm", className)} aria-label={label}>
    {links.map((link) => <a key={link.label} href={link.href}
      className="relative inline-flex min-h-11 items-center py-1 no-underline transition-[color,transform] duration-[var(--motion-normal)] ease-[var(--motion-ease)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[var(--motion-normal)] after:ease-[var(--motion-ease)] after:content-[''] hover:-translate-y-0.5 hover:text-[var(--text-accent)] hover:after:scale-x-100 focus-visible:-translate-y-0.5 focus-visible:text-[var(--text-accent)] focus-visible:after:scale-x-100 motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0">
      {link.label}
    </a>)}
  </nav>;
}
