import { content } from "@/lib/content";
import { site } from "@/data/site";
import { Lines } from "./ui/Lines";
import { WhatsAppIcon } from "./ui/Icons";

/** Resultados reales tomados de Ads Manager. Los números cuentan hacia arriba al entrar en pantalla. */
export function CaseStudies() {
  const c = content.case;
  return (
    <section id="casos" className="sec case bt" aria-labelledby="casos-title">
      <div className="wrap">
        <div className="g2">
          <Lines id="casos-title" lines={["Resultados que", "se pueden medir."]} className="lg" />
          <p className="lede">Contenido que se ve. Estrategia que se siente. Resultados que se miden.</p>
        </div>
        <article className="case-card" aria-label={`Caso: ${c.client}`}>
          <header className="case-h">
            <h3 className="display md">{c.client}</h3>
            <p>{c.industry}</p>
            <p className="muted">{c.period}</p>
          </header>
          <dl className="case-m">
            {c.metrics.map((m) => (
              <div key={m.label}>
                <dd className="display" data-count={m.value} data-decimals={m.decimals} data-prefix={m.prefix}>{m.prefix}{m.value.toFixed(m.decimals)}</dd>
                <dt>{m.label}</dt>
              </div>
            ))}
          </dl>
          <footer className="case-f">
            <p className="muted">{c.note} <a className="ulink" href="/resultados">Ver resultados</a></p>
            <a className="btn solid" href={site.whatsapp.href} target="_blank" rel="noopener" data-magnetic=""><WhatsAppIcon /> Quiero resultados así</a>
          </footer>
        </article>
      </div>
    </section>
  );
}
