"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ExperienceTabs({ label, tabs, home = false }: { label: string; tabs: { id: string; label: string; content: ReactNode }[]; home?: boolean }) {
  const [active, setActive] = useState(0);
  const prefix = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={label}>
        {tabs.map((tab, index) => <Button key={tab.id} id={`${prefix}-${tab.id}-tab`} type="button" role="tab" variant="outline" className={cn("rounded-full border-[var(--border-strong)] bg-transparent px-6 text-base text-foreground aria-selected:border-foreground aria-selected:bg-foreground aria-selected:text-background hover:border-foreground", home && "relative transition-[background-color,border-color,color,box-shadow,transform] duration-[350ms] ease-out hover:z-10 hover:bg-[var(--action-soft)] hover:shadow-[0_4px_16px_-8px_var(--text-primary)] focus-visible:z-10 aria-selected:hover:bg-foreground aria-selected:hover:text-background motion-safe:hover:scale-[1.05] motion-safe:focus-visible:scale-[1.05] motion-reduce:transition-none")}
          ref={(node) => { refs.current[index] = node; }} tabIndex={active === index ? 0 : -1}
          aria-selected={active === index} aria-controls={`${prefix}-${tab.id}-panel`} onClick={() => setActive(index)}
          onKeyDown={(event) => {
            let next: number;
            if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
            else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = tabs.length - 1;
            else return;
            event.preventDefault();
            setActive(next);
            refs.current[next]?.focus();
          }}>{tab.label}</Button>)}
      </div>
      {tabs.map((tab, index) => <div key={tab.id} role="tabpanel" tabIndex={0} id={`${prefix}-${tab.id}-panel`}
        aria-labelledby={`${prefix}-${tab.id}-tab`} hidden={active !== index}>{tab.content}</div>)}
    </>
  );
}
