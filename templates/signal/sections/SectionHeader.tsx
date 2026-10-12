export function SectionHeader({ id, kicker, title, intro }: { id: string; kicker: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-[64ch]">
      <p className="sg-kicker">{kicker}</p>
      <h2 id={id} className="sg-h2 mt-2 text-ink">
        {title}
      </h2>
      {intro && <p className="mt-3 text-[16px] text-muted">{intro}</p>}
    </div>
  );
}
