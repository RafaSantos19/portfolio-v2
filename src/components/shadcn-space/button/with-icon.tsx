import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function WithIconLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Button
      asChild
      variant="portfolio"
      size="portfolio"
      className={cn(
        "group relative w-fit max-w-full overflow-hidden ps-6 pe-14 transition-all duration-500 motion-reduce:transition-none motion-safe:hover:ps-14 motion-safe:hover:pe-6 motion-safe:focus-visible:ps-14 motion-safe:focus-visible:pe-6",
        className,
      )}
    >
      <a href={href}>
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden="true"
          className="absolute end-1 flex size-10 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 motion-reduce:transition-none motion-safe:group-hover:end-[calc(100%-2.75rem)] motion-safe:group-hover:rotate-45 motion-safe:group-focus-visible:end-[calc(100%-2.75rem)] motion-safe:group-focus-visible:rotate-45"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </a>
    </Button>
  );
}
