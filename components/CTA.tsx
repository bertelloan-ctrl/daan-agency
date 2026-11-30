import { site } from "@/data/site";
import { Lines } from "./ui/Lines";
import { WhatsAppIcon, InstagramIcon, PeakGlyph } from "./ui/Icons";

export function CTA() {
  return (
    <section id="contacto" className="sec bt contact" aria-labelledby="contacto-title">
      <div className="peakbg" data-parallax="-0.1"><PeakGlyph /></div>
      <div className="wrap">
        <Lines id="contacto-title" lines={["Tu negocio ya está", "en marcha. Ahora", "hagamos que crezca."]} className="xl" />
        <div className="crow">
          <div className="ctas">
            <a className="btn solid xl" href={site.whatsapp.href} target="_blank" rel="noopener" data-magnetic=""><WhatsAppIcon /> Hablemos por WhatsApp</a>
            <a className="btn ghost xl" href={site.instagram.href} target="_blank" rel="noopener" data-magnetic=""><InstagramIcon /> Ver Instagram</a>
          </div>
          <address>
            <a href={site.whatsapp.href} target="_blank" rel="noopener">{site.whatsapp.display}</a>
            <a href={site.instagram.href} target="_blank" rel="noopener">{site.instagram.handle}</a>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          </address>
        </div>
      </div>
    </section>
  );
}
