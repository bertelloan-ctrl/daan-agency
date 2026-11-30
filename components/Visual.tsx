import { content } from "@/lib/content";

/** Paneles gráficos para pasos que no son un video: el plan de contenido y las métricas reales del caso. */
export function PlanGraphic() {
  const formats = ["Reel", "Anuncio", "Carrusel", "Historia", "Reel", "Promo", "Reel"];
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <div className="plan" aria-hidden="true">
      <p className="plan-t">Plan de contenido</p>
      <div className="plan-g">
        {days.map((d, i) => (
          <div key={i} className="plan-c" style={{ ["--i" as string]: i }}>
            <span>{d}</span><b>{formats[i]}</b>
          </div>
        ))}
      </div>
      <div className="plan-bars">
        {["Mensaje", "Formato", "Canal", "Objetivo"].map((k, i) => (
          <div key={k} className="plan-b" style={{ ["--i" as string]: i }}><span>{k}</span><i /></div>
        ))}
      </div>
    </div>
  );
}

export function MetricsGraphic() {
  const m = content.case.metrics;
  return (
    <div className="mg">
      <p className="mg-t">{content.case.client}: Meta Ads, últimos 30 días</p>
      {m.slice(0, 2).map((x) => (
        <div key={x.label} className="mg-row">
          <b className="display" data-count={x.value} data-decimals={x.decimals} data-prefix={x.prefix}>{x.prefix}{x.value.toFixed(x.decimals)}</b>
          <span>{x.label}</span>
        </div>
      ))}
      <div className="mg-chart" aria-hidden="true">
        {[22, 30, 26, 41, 38, 52, 47, 63, 58, 71, 69, 84].map((h, i) => <i key={i} style={{ ["--h" as string]: `${h}%`, ["--i" as string]: i }} />)}
      </div>
    </div>
  );
}

/** Navegador ilustrativo para el servicio de páginas web: una página con trabajo real que se desplaza sola. */
export function WebGraphic() {
  const shots = ["rest-flameado", "amelie-rubios", "konet-fade", "texas-ribs-antojo", "spa-terapeutico", "rest-sushi"]
    .map((id) => content.library.find((p) => p.id === id)!)
    .map((p) => p.poster ?? p.src);
  const page = (
    <>
      <div className="web-nav"><i /><span /><span /><span /><b /></div>
      <div className="web-hero"><i className="w1" /><i className="w2" /><i className="w3" /><b /></div>
      <div className="web-grid">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {shots.map((s) => <img key={s} src={s} alt="" loading="lazy" />)}
      </div>
      <div className="web-cta"><i /><b /></div>
    </>
  );
  return (
    <div className="web" aria-hidden="true">
      <div className="web-bar"><span /><span /><span /><em>tunegocio.com</em></div>
      <div className="web-view">
        <div className="web-page">{page}{page}</div>
      </div>
    </div>
  );
}
