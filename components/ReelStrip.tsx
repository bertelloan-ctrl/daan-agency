import { content, pieces } from "@/lib/content";
import { Tile } from "./ui/Media";

/** Tira horizontal de reels reales que corre sola debajo del hero. Se acelera con el scroll. */
export function ReelStrip() {
  const items = pieces(content.strip);
  return (
    <section className="strip" aria-label="Reels producidos por DAAN">
      <div className="strip-track" data-strip="">
        {items.map((p) => <Tile key={p.id} p={p} />)}
        {items.map((p) => <Tile key={`d-${p.id}`} p={p} hidden />)}
      </div>
    </section>
  );
}
