import { clients, type Client } from "@/data/clients";
import { Lines } from "./ui/Lines";

function Row({ items, reverse, duration }: { items: Client[]; reverse?: boolean; duration: number }) {
  return (
    <div className="mq">
      <ul className={`mqt${reverse ? " rev" : ""}`} style={{ ["--d" as string]: `${duration}s` }}>
        {[...items, ...items].map((c, i) => (
          <li key={`${c.name}-${i}`} aria-hidden={i >= items.length || undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.logo} alt={i < items.length ? c.name : ""} style={{ height: `calc(var(--lh) * ${c.scale ?? 1})` }} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ClientsMarquee() {
  const half = Math.ceil(clients.length / 2);
  return (
    <section id="marcas" className="brands" aria-labelledby="marcas-title">
      <div className="wrap shead">
        <Lines id="marcas-title" lines={["Trabajamos con marcas", "que quieren crecer."]} className="md" />
        <p className="muted">Restaurantes, salones, clínicas, hospedaje, industria y producto. Cada logo es un cliente real.</p>
      </div>
      <Row items={clients.slice(0, half)} duration={55} />
      <Row items={clients.slice(half)} duration={65} reverse />
      <ul className="wall wrap" aria-label="Todas las marcas" data-stagger="">
        {clients.map((c, i) => (
          <li key={c.name} className="lw" style={{ ["--i" as string]: i }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.logo} alt={c.name} loading="lazy" style={{ height: `calc(var(--wh) * ${c.scale ?? 1})` }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
