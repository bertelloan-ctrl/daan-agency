import { content, piece } from "@/lib/content";
import { Lines } from "./ui/Lines";
import { Media } from "./ui/Media";
import { PeakGlyph } from "./ui/Icons";
import { MetricsGraphic, PlanGraphic, WebGraphic } from "./Visual";

function Visual({ id }: { id: string }) {
  if (id === "@metrics") return <MetricsGraphic />;
  if (id === "@plan") return <PlanGraphic />;
  if (id === "@web") return <WebGraphic />;
  return <Media p={piece(id)} className="fill" />;
}

export function Services() {
  const list = content.services;
  return (
    <section id="servicios" className="sec light" aria-labelledby="servicios-title">
      <div className="wrap">
        <div className="g2">
          <Lines id="servicios-title" lines={["No hacemos contenido", "por hacer contenido."]} className="lg" />
          <p className="big">Entendemos qué vendes, cómo comunicarlo y qué necesita ver tu cliente para tomar acción.</p>
        </div>
        <div className="svc">
          <ul className="svl">
            {list.map((s, i) => (
              <li key={s.name} className={`si${i === 0 ? " on" : ""}`} data-si={i}>
                <button type="button" aria-expanded={i === 0}>
                  <span className="sn display">{s.name}</span>
                  <PeakGlyph />
                </button>
                <div className="acc">
                  <p className="sl">{s.line}</p>
                  <p className="sx">{s.includes}</p>
                  <div className="am"><Visual id={s.media} /></div>
                </div>
              </li>
            ))}
          </ul>
          <div className="svp">
            <div className="pf">
              {list.map((s, i) => <div key={s.name} className={`pl${i === 0 ? " on" : ""}`} data-pl={i}><Visual id={s.media} /></div>)}
            </div>
            {list.map((s, i) => (
              <div key={s.name} className={`pt${i === 0 ? " on" : ""}`} data-pt={i}>
                <p className="sl">{s.line}</p>
                <p className="sx">{s.includes}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
