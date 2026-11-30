import { content, piece } from "@/lib/content";
import { Media } from "./ui/Media";

/** Pieza horizontal que crece hasta ocupar la pantalla mientras haces scroll. */
export function Film() {
  const p = piece(content.film[0]);
  return (
    <section className="film" data-film="" aria-labelledby="film-title">
      <div className="film-sticky">
        <div className="film-frame">
          <Media p={p} />
          <div className="film-shade" />
          <div className="film-copy wrap">
            <h2 id="film-title" className="display lg">Recorridos que<br />venden el espacio.</h2>
            <p>{p.client}: {p.title.toLowerCase()}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
