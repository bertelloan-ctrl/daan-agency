import { site } from "@/data/site";
import { content } from "@/lib/content";
import { WhatsAppIcon, PeakGlyph } from "./ui/Icons";

/** Los dos picos del monograma se dibujan y se vuelven ventanas que rotan entre clips de distintos giros. */
function Peak({ srcs, cls }: { srcs: string[]; cls: string }) {
  return (
    <div className={`pw ${cls}`} data-cycle="">
      {srcs.map((s, i) => (
        <video key={s} className={`cyc lv eager${i === 0 ? " on" : ""}`} data-src={s} muted loop playsInline preload="none" aria-hidden="true" />
      ))}
    </div>
  );
}

export function Hero() {
  const lines = ["Marketing que", "se ve bien.", "Y funciona", "todavía mejor."];
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hgrid">
        <div className="peaks" aria-hidden="true">
          <Peak srcs={content.hero.peakA} cls="pa" />
          <Peak srcs={content.hero.peakB} cls="pb" />
          <svg viewBox="0 0 640 400">
            <defs>
              <linearGradient id="mt" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8e8a83" /><stop offset=".35" stopColor="#f5f3ef" /><stop offset=".55" stopColor="#b4b0a8" /><stop offset=".75" stopColor="#faf8f4" /><stop offset="1" stopColor="#97938c" />
              </linearGradient>
            </defs>
            <polyline pathLength={1} className="stroke s1" points="20,380 200,40 380,380" />
            <polyline pathLength={1} className="stroke s2" points="260,380 440,40 620,380" />
          </svg>
        </div>
        <div className="htext">
          <h1 id="hero-title" className="display xl load">
            {lines.map((l, i) => <span key={l} className="ln" style={{ ["--k" as string]: i }}><span>{l}</span></span>)}
          </h1>
          <p className="lede fade">Estrategia, contenido, publicidad y páginas web para negocios que ya están vendiendo y quieren crecer.</p>
          <div className="ctas fade">
            <a className="btn solid" href={site.whatsapp.href} target="_blank" rel="noopener" data-magnetic=""><WhatsAppIcon /> Hablemos de tu negocio</a>
            <a className="btn ghost" href="#trabajo" data-magnetic="">Ver nuestro trabajo</a>
          </div>
          <p className="proof fade"><PeakGlyph className="proof-g" /><span><b>{content.clientsStat.prefix}{content.clientsStat.value} clientes</b> ya pautan con nosotros</span></p>
        </div>
      </div>
    </section>
  );
}
