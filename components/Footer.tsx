import { site } from "@/data/site";
import { WhatsAppIcon } from "./ui/Icons";

export function Footer() {
  return (
    <>
      <footer>
        <div className="wrap frow">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logos/daan-logo-full.webp" alt="DAAN Agency" className="flogo" loading="lazy" />
            <p className="muted">Convertimos marketing en resultados.</p>
          </div>
          <nav aria-label="Pie de página">
            {site.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div className="fr">
            <a href={site.whatsapp.href} target="_blank" rel="noopener">WhatsApp {site.whatsapp.display}</a>
            <a href={site.instagram.href} target="_blank" rel="noopener">Instagram {site.instagram.handle}</a>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            <small>© {new Date().getFullYear()} DAAN Agency</small>
          </div>
        </div>
      </footer>
      <a className="mwa" id="mwa" href={site.whatsapp.href} target="_blank" rel="noopener"><WhatsAppIcon /> Hablemos</a>
      <div className="cursor" aria-hidden="true"><span /></div>
    </>
  );
}
