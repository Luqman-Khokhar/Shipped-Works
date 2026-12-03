/** A ruled list, one item per line. */
export function LineList({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item} className="border-b border-line py-3 first:pt-0">
          {item}
        </li>
      ))}
    </ul>
  );
}
