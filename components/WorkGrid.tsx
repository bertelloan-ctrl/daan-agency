import { content, pieces, type Piece } from "@/lib/content";
import { Lines } from "./ui/Lines";
import { Tile } from "./ui/Media";

function Columns({ items, n, className }: { items: Piece[]; n: number; className: string }) {
  const cols = Array.from({ length: n }, (_, c) => items.filter((_, i) => i % n === c));
  return (
    <div className={`reels ${className}`} style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
      {cols.map((col, i) => (
        <div key={i} className="col">
          <div className={`track${i % 2 ? " rev" : ""}`} style={{ ["--d" as string]: `${44 + col.length * 5 + i * 5}s` }}>
            {col.map((p) => <Tile key={p.id} p={p} />)}
            {col.map((p) => <Tile key={`d-${p.id}`} p={p} hidden />)}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Muro de reels: columnas que suben y bajan solas con el trabajo completo, tal como se publicó. */
export function WorkGrid() {
  const items = pieces(content.wall);
  return (
    <section id="trabajo" className="sec work" aria-labelledby="trabajo-title">
      <div className="wrap shead">
        <Lines id="trabajo-title" lines={["Contenido que llama la atención.", "Campañas que hacen algo con ella."]} className="lg" />
        <p className="muted">{content.library.length} piezas reales en esta página.</p>
      </div>
      <Columns items={items} n={4} className="d4" />
      <Columns items={items} n={2} className="d2" />
    </section>
  );
}
