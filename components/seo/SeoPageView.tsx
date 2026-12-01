import type { Metadata } from "next";
import { site } from "@/data/site";
import { content, pieces } from "@/lib/content";
import { seoPages, pagePath, PROCESS, type SeoPage, type SeoSection } from "@/lib/seo-pages";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Interactions } from "@/components/Interactions";
import { Tile } from "@/components/ui/Media";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WebGraphic } from "@/components/Visual";

const groupName = { servicios: "Servicios", giros: "Giros", resultados: "Resultados" } as const;

export function seoMetadata(p: SeoPage): Metadata {
  const url = `${site.url}${pagePath(p)}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "es_MX",
      url,
      siteName: site.name,
      title: p.title,
      description: p.description,
      images: [{ url: `${site.url}/opengraph-image.jpg`, width: 1200, height: 630, alt: p.h1 }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [`${site.url}/opengraph-image.jpg`] },
  };
}

function Metrics() {
  const c = content.case;
  return (
    <div className="case-card in">
      <header className="case-h">
        <h3 className="display md">{c.client}</h3>
        <p>{c.industry}</p>
        <p className="muted">{c.period}</p>
      </header>
      <dl className="case-m">
        {c.metrics.map((m) => (
          <div key={m.label}>
            <dd className="display">{m.prefix}{m.value.toLocaleString("es-MX", { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals })}</dd>
            <dt>{m.label}</dt>
          </div>
        ))}
      </dl>
      <p className="muted case-note">{c.note}</p>
    </div>
  );
}

function Section({ s }: { s: SeoSection }) {
  const head = <h2 className="display md seo-h2">{s.h2}</h2>;
  switch (s.kind) {
    case "list":
      return <section className="seo-sec wrap">{head}<ul className="seo-list">{s.items.map((i) => <li key={i}>{i}</li>)}</ul></section>;
    case "text":
      return <section className="seo-sec wrap">{head}<div className="seo-prose">{s.paragraphs.map((t) => <p key={t}>{t}</p>)}</div></section>;
    case "metrics":
      return <section className="seo-sec wrap">{head}<Metrics /></section>;
    case "work":
      return (
        <section className="seo-sec">
          <div className="wrap">{head}</div>
          <div className="rail" data-rail="">
            {pieces(s.pieces).map((p) => <Tile key={p.id} p={p} className="rail-item" />)}
          </div>
          <ul className="sr">{pieces(s.pieces).map((p) => <li key={p.id}>{p.alt}</li>)}</ul>
        </section>
      );
    case "web":
      return (
        <section className="seo-sec wrap seo-web">
          <div>{head}<div className="seo-prose">{s.paragraphs.map((t) => <p key={t}>{t}</p>)}</div></div>
          <div className="seo-web-box"><WebGraphic /></div>
        </section>
      );
    case "process":
      return (
        <section className="seo-sec wrap">
          {head}
          <ol className="seo-steps">
            {PROCESS.map((st, i) => (
              <li key={st.t}><span className="display" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{st.t}</h3><p>{st.d}</p></li>
            ))}
          </ol>
        </section>
      );
    case "clients":
      return <section className="seo-sec wrap">{head}<ul className="seo-chips">{s.clients.map((c) => <li key={c}>{c}</li>)}</ul></section>;
  }
}

/** Plantilla común de las páginas de servicios, giros y resultados. */
export function SeoPageView({ page }: { page: SeoPage }) {
  const url = `${site.url}${pagePath(page)}`;
  const crumbs = [
    { name: "Inicio", item: site.url },
    ...(page.group === "resultados" ? [] : [{ name: groupName[page.group], item: undefined }]),
    { name: page.name, item: url },
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.filter((c) => c.item).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
    },
    page.group !== "resultados" && {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      serviceType: page.name,
      description: page.description,
      url,
      areaServed: { "@type": "City", name: "Ciudad de México" },
      provider: { "@type": "ProfessionalService", name: "DAAN Agency", url: site.url, telephone: "+52 55 2519 5417" },
    },
  ].filter(Boolean);
  const related = seoPages.filter((p) => p !== page);

  return (
    <>
      <Header />
      <main id="contenido" className="seo-page">
        <article>
          <header className="wrap seo-hero">
            <nav aria-label="Ruta" className="crumbs">
              <a href="/">Inicio</a>
              {page.group !== "resultados" && <span>{groupName[page.group]}</span>}
              <span aria-current="page">{page.name}</span>
            </nav>
            <h1 className="display xl">{page.h1}</h1>
            <div className="seo-intro">
              {page.intro.map((t) => <p key={t}>{t}</p>)}
            </div>
            <div className="ctas">
              <a className="btn solid" href={site.whatsapp.href} target="_blank" rel="noopener" data-magnetic=""><WhatsAppIcon /> Hablemos de tu negocio</a>
              <a className="btn ghost" href="/#trabajo">Ver todo el trabajo</a>
            </div>
          </header>
          {page.sections.map((s) => <Section key={s.h2} s={s} />)}
        </article>

        <section className="seo-sec wrap" aria-labelledby="mas-title">
          <h2 id="mas-title" className="display md seo-h2">Servicios y giros</h2>
          <ul className="seo-links">
            {related.map((p) => <li key={pagePath(p)}><a href={pagePath(p)}>{p.name}</a></li>)}
          </ul>
        </section>

        <section className="sec bt contact" aria-labelledby="seo-cta">
          <div className="wrap">
            <h2 id="seo-cta" className="display lg">Tu negocio ya está en marcha.<br />Ahora hagamos que crezca.</h2>
            <div className="ctas">
              <a className="btn solid xl" href={site.whatsapp.href} target="_blank" rel="noopener" data-magnetic=""><WhatsAppIcon /> Hablemos por WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Interactions />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
