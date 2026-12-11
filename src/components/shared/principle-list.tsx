export function PrincipleList({ items }: { items: { title: string; description: string }[] }) {
  return (
    <ul className="m-0 list-none border-b border-border p-0">
      {items.map((item) => <li key={item.title} className="grid grid-cols-2 items-baseline gap-12 border-t border-border py-8 transition-colors duration-[var(--motion-normal)] hover:bg-accent max-[700px]:grid-cols-1 max-[700px]:gap-3">
        <h3 className="text-[clamp(1.5rem,3vw,2.125rem)] leading-[1.15] font-semibold tracking-[-.025em]">{item.title}</h3>
        <p className="text-muted-foreground">{item.description}</p>
      </li>)}
    </ul>
  );
}
