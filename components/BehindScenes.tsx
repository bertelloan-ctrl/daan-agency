import { content, pieces } from "@/lib/content";
import { Lines } from "./ui/Lines";
import { Tile } from "./ui/Media";

/** Grabaciones de producción en tres columnas que se mueven a distinta velocidad con el scroll. */
export function BehindScenes() {
  const items = pieces(content.bts);
  const cols = [0, 1, 2].map((c) => items.filter((_, i) => i % 3 === c));
  const speeds = [0.08, -0.05, 0.12];
  return (
    <section className="sec bts" aria-labelledby="bts-title">
      <div className="wrap g2">
        <Lines id="bts-title" lines={["Así se construye", "una campaña."]} className="lg" />
        <p className="lede">Grabamos en el lugar: cocina, cabina y sillón. Lo que no se ve en el feed también es parte del resultado.</p>
      </div>
      <div className="wrap bts-grid">
        {cols.map((col, i) => (
          <div key={i} className="bts-col" data-parallax={speeds[i]}>
            {col.map((p) => <Tile key={p.id} p={p} />)}
          </div>
        ))}
      </div>
    </section>
  );
}
