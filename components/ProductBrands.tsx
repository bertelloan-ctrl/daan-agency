import { content, pieces } from "@/lib/content";
import { site } from "@/data/site";
import { Lines } from "./ui/Lines";
import { Tile } from "./ui/Media";
import { WhatsAppIcon } from "./ui/Icons";

export function ProductBrands() {
  return (
    <section id="producto" className="sec bt" aria-labelledby="producto-title">
      <div className="wrap g2">
        <Lines id="producto-title" lines={["¿Tienes un producto", "que merece llegar", "a más personas?"]} className="lg" />
        <div>
          <p className="big muted">Creamos contenido y campañas diseñadas para llamar la atención, posicionar tu marca y convertir esa atención en ventas.</p>
          <a className="btn solid" href={site.whatsapp.href} target="_blank" rel="noopener" data-magnetic=""><WhatsAppIcon /> Quiero hacer crecer mi marca</a>
        </div>
      </div>
      <div className="rail prod" data-rail="">
        {pieces(content.products).map((p) => <Tile key={p.id} p={p} className="rail-item" />)}
      </div>
    </section>
  );
}
