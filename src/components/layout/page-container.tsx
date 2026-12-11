import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function PageContainer({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("mx-auto w-[calc(100%-2*var(--page-gutter))] max-w-[var(--page-width)]", className)} {...props} />;
}
