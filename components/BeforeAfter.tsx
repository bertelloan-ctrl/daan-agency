import { content } from "@/lib/content";
import { Lines } from "./ui/Lines";

/** Comparador de antes y después: se arrastra la línea para ver el cambio. */
export function BeforeAfter() {
  const { client, items } = content.beforeAfter;
  return (
    <section className="sec ba-sec bt" aria-labelledby="ba-title">
      <div className="wrap ba-grid">
        <div className="ba-copy">
          <Lines id="ba-title" lines={["El resultado", "también se", "tiene que ver."]} className="lg" />
          <p className="big muted">Fotografía de antes y después para {client}. Arrastra la línea.</p>
          <div className="ba-tabs" role="tablist" aria-label="Comparativos">
            {items.map((it, i) => (
              <button key={it.id} type="button" role="tab" aria-selected={i === 0} className={i === 0 ? "on" : ""} data-ba-tab={i}>{it.label}</button>
            ))}
          </div>
        </div>
        <div className="ba-stage">
          {items.map((it, i) => (
            <div key={it.id} className={`ba${i === 0 ? " on" : ""}`} data-ba={i} style={{ ["--pos" as string]: "50%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ba-after" src={it.after} alt={`Después de ${it.label.toLowerCase()} en ${client}, salón en CDMX`} loading="lazy" />
              <div className="ba-before">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.before} alt={`Antes de ${it.label.toLowerCase()} en ${client}, salón en CDMX`} loading="lazy" />
              </div>
              <span className="ba-tag l">Antes</span><span className="ba-tag r">Después</span>
              <div className="ba-handle" aria-hidden="true"><i /></div>
              <input type="range" min={0} max={100} defaultValue={50} aria-label={`Comparar antes y después: ${it.label}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
