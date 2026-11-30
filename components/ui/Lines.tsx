/** Titular que entra línea por línea detrás de una máscara al aparecer en pantalla. */
export function Lines({
  lines,
  as: Tag = "h2",
  className = "",
  id,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
}) {
  return (
    <Tag className={`display ${className}`} id={id} data-reveal="">
      {lines.map((l, i) => (
        <span key={i} className="ln" style={{ ["--k" as string]: i }}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
