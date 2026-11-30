import { content, pieces } from "@/lib/content";
import { site } from "@/data/site";
import { Lines } from "./ui/Lines";
import { Tile } from "./ui/Media";
import { WhatsAppIcon } from "./ui/Icons";

/** Trabajo real organizado por giro: el prospecto encuentra rápido piezas de un negocio como el suyo. */
export function Sectors() {
  const sectors = content.sectors;
  return (
    <section id="giros" className="sec sectors" aria-labelledby="giros-title">
      <div className="wrap shead">
        <Lines id="giros-title" lines={["Hay contenido", "para cada giro."]} className="lg" />
        <p className="muted">Escoge el tuyo y mira lo que ya hemos producido para negocios como el tuyo.</p>
      </div>
      <div className="wrap">
        <div className="tabs" role="tablist" aria-label="Giros">
          {sectors.map((s, i) => (
            <button key={s.id} type="button" role="tab" id={`tab-${s.id}`} aria-controls={`panel-${s.id}`} aria-selected={i === 0} data-tab={i} className={i === 0 ? "on" : ""}>
              {s.name}<sup>{s.items.length}</sup>
            </button>
          ))}
        </div>
      </div>
      {sectors.map((s, i) => (
        <div key={s.id} role="tabpanel" id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`} className={`panel${i === 0 ? " on" : ""}`} data-panel={i} hidden={i !== 0}>
          <div className="wrap panel-head">
            <p className="panel-line">{s.line}</p>
            <a className="btn ghost sm" href={site.whatsapp.href} target="_blank" rel="noopener"><WhatsAppIcon /> Quiero algo así</a>
          </div>
          <div className="rail" data-rail="">
            {pieces(s.items).map((p) => (
              <Tile key={p.id} p={p} className="rail-item" />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
