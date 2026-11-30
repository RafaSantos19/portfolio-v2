// Pautas de prévia; os artigos completos ainda serão adicionados.
import type { ArticleCategory } from "@/features/writing/types";

export const metadata = [
  { id: "reusable-cms", categories: ["architecture"] },
  { id: "business-processes", categories: ["engineering", "product"] },
  { id: "component-boundaries", categories: ["engineering"] },
  { id: "architecture-decisions", categories: ["architecture"] },
  { id: "requirements", categories: ["product"] },
  { id: "incremental-delivery", categories: ["engineering", "product"] },
] as const satisfies readonly { id: string; categories: readonly ArticleCategory[] }[];
