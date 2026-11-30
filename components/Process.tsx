import { content, piece } from "@/lib/content";
import { Lines } from "./ui/Lines";
import { Media } from "./ui/Media";
import { MetricsGraphic, PlanGraphic, WebGraphic } from "./Visual";

function Visual({ id }: { id: string }) {
  if (id === "@metrics") return <MetricsGraphic />;
  if (id === "@plan") return <PlanGraphic />;
  if (id === "@web") return <WebGraphic />;
  return <Media p={piece(id)} className="fill" />;
}

export function Process() {
  const steps = content.process;
  return (
    <section id="proceso" className="sec bt" aria-labelledby="proceso-title">
      <div className="wrap">
        <div className="g2">
          <Lines id="proceso-title" lines={["De la idea", "a la campaña."]} className="lg" />
          <p className="lede">Estrategia antes que publicaciones. Así trabajamos cada cuenta, de principio a fin.</p>
        </div>
        <div className="proc">
          <ol className="steps" data-steps="">
            <div className="pbar" aria-hidden="true"><i data-pfill="" /></div>
            {steps.map((s, i) => (
              <li key={s.n} className={`st${i === 0 ? " on" : ""}`} data-st={i}>
                <span className="num display" aria-hidden="true">{s.n}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.text}</p>
                <div className="sm-media"><Visual id={s.media} /></div>
              </li>
            ))}
          </ol>
          <div className="pmed">
            <div className="pf">
              {steps.map((s, i) => <div key={s.n} className={`pl${i === 0 ? " on" : ""}`} data-pm={i}><Visual id={s.media} /></div>)}
              <span className="cnt" data-cnt="">01 / {String(steps.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
