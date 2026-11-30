import { content } from "@/lib/content";

/** Manifiesto: las palabras se encienden conforme avanza el scroll. */
export function WhyDaan() {
  const m = content.manifesto;
  return (
    <section className="sec manifesto" aria-labelledby="por-que-title">
      <div className="wrap">
        <h2 id="por-que-title" className="sr">Por qué DAAN</h2>
        <p className="sr">{m.join(" ")}</p>
        <div className="display mf" data-mf="" aria-hidden="true">
          {m.map((line, li) => (
            <span key={li} className="mf-l">
              {line.split(" ").map((w, wi) => <span key={wi} className="w">{w} </span>)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
