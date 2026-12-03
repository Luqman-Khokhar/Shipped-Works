export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-pill border border-line bg-surface px-3 py-1 text-small text-ink-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
