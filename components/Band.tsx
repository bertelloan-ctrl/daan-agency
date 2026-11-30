import { content } from "@/lib/content";
import { PeakGlyph } from "./ui/Icons";

/** Franja tipográfica gigante que se desplaza con el scroll. */
export function Band() {
  const words = [...content.band, ...content.band, ...content.band];
  return (
    <div className="band" aria-hidden="true">
      <div className="band-row" data-band="1">
        {words.map((w, i) => <span key={i}>{w}<PeakGlyph className="bg" /></span>)}
      </div>
      <div className="band-row outline" data-band="-1">
        {words.map((w, i) => <span key={i}>{w}<PeakGlyph className="bg" /></span>)}
      </div>
    </div>
  );
}
