export function Chips({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[12px] leading-5 text-ink">
          {item}
        </li>
      ))}
    </ul>
  );
}
