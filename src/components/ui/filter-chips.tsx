"use client";

import { Button } from "./button";

export type FilterOption = { id: string; label: string; count?: number };

export function FilterChips({ label, options, selected, onChange, controls }: {
  label: string;
  options: FilterOption[];
  selected: string;
  onChange: (id: string) => void;
  controls: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((option) => (
        <Button key={option.id} type="button" variant="filter" size="filter"
          aria-pressed={selected === option.id} aria-controls={controls} onClick={() => onChange(option.id)}>
          {option.label}{option.count !== undefined && <span className="font-mono text-sm"> · {option.count.toString().padStart(2, "0")}</span>}
        </Button>
      ))}
    </div>
  );
}
