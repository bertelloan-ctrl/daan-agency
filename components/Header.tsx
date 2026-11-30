import { site } from "@/data/site";
import { WhatsAppIcon, InstagramIcon } from "./ui/Icons";

export function Header() {
  return (
    <>
      <div className="progress" aria-hidden="true"><i data-progress="" /></div>
      <header id="hdr">
        <div className="wrap hrow">
          <a href="#contenido" className="brand" aria-label="DAAN Agency, inicio">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logos/daan-monogram.webp" alt="" width={70} height={29} />
            <span className="wordmark">DAAN</span>
          </a>
          <nav className="nav" aria-label="Principal">
            {site.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div className="hcta">
            <a className="btn solid sm" href={site.whatsapp.href} target="_blank" rel="noopener" data-magnetic="">Hablemos</a>
            <button className="burger" id="burger" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="Abrir menú"><i /><i /></button>
          </div>
        </div>
      </header>
      <div id="mmenu" className="mmenu" hidden>
        <nav aria-label="Móvil">
          {site.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="mm-cta">
          <a className="btn solid" href={site.whatsapp.href} target="_blank" rel="noopener"><WhatsAppIcon /> Hablemos por WhatsApp</a>
          <a className="btn ghost" href={site.instagram.href} target="_blank" rel="noopener"><InstagramIcon /> {site.instagram.handle}</a>
        </div>
      </div>
    </>
  );
}
