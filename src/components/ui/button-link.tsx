import Link from "next/link";
import type { ComponentProps } from "react";
import { Button } from "./button";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: "primary" | "outline" | "accent" };

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  const buttonVariant = variant === "outline" ? "portfolioOutline" : variant === "accent" ? "portfolioAccent" : "portfolio";
  return <Button asChild variant={buttonVariant} size="portfolio" className={className}>
    <Link {...props} />
  </Button>;
}
