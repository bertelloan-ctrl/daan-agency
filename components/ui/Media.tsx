import type { Piece } from "@/lib/content";

/**
 * Video o imagen de una pieza. Los videos no descargan nada hasta acercarse a la
 * pantalla (data-src) y solo se reproducen mientras se ven: lo maneja lib/interactions.js.
 */
export function Media({ p, className = "", eager = false }: { p: Piece; className?: string; eager?: boolean }) {
  if (p.kind === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`media ${className}`} src={p.src} alt={`${p.title}, ${p.client}`} loading={eager ? "eager" : "lazy"} decoding="async" />;
  }
  return (
    <video
      className={`media lv ${className}`}
      data-src={p.src}
      poster={p.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${p.title}, ${p.client}`}
    />
  );
}

/** Tarjeta con pie: cliente y título. */
export function Tile({ p, className = "", hidden = false }: { p: Piece; className?: string; hidden?: boolean }) {
  return (
    <figure className={`tile ${className}`} style={{ aspectRatio: p.ratio }} data-cursor="Ver" aria-hidden={hidden || undefined}>
      <Media p={p} />
      <figcaption>
        <b>{p.client}</b>
        <span>{p.title}</span>
      </figcaption>
    </figure>
  );
}
