/** Dominio de producción. NEXT_PUBLIC_SITE_URL o SITE_URL pueden sobreescribirlo, pero solo con
 *  un dominio público real (https y con punto en el nombre): una dirección de desarrollo se ignora. */
const PROD_URL = "https://daanagencymex.com";

function publicUrl(value: string | undefined): string | null {
  try {
    const u = new URL((value ?? "").trim());
    return u.protocol === "https:" && u.hostname.includes(".") && !u.hostname.startsWith("127.") ? u.origin : null;
  } catch {
    return null;
  }
}

const siteUrl = publicUrl(process.env.NEXT_PUBLIC_SITE_URL) ?? publicUrl(process.env.SITE_URL) ?? PROD_URL;

export const site = {
  name: "DAAN Agency",
  url: siteUrl,
  title: "Agencia de Marketing Digital en CDMX | DAAN Agency",
  description:
    "Agencia de marketing digital en CDMX. Meta Ads, contenido, grabación y páginas web para salones, restaurantes, clínicas y hoteles. +40 marcas ya pautan.",
  whatsapp: {
    display: "+52 55 2519 5417",
    href: "https://wa.me/message/OSTLZT6JUHHZO1",
  },
  instagram: { handle: "@daanagencymx", href: "https://www.instagram.com/daanagencymx?srtk=MW56Z2h1a3UxcXF1bg%3D%3D&utm_source=qr" },
  /** Agrega el correo cuando exista y aparecerá en contacto y footer. */
  email: "",
  nav: [
    { label: "Trabajo", href: "/#trabajo" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Proceso", href: "/#proceso" },
    { label: "Marcas", href: "/#marcas" },
    { label: "Contacto", href: "/#contacto" },
  ],
};
