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
