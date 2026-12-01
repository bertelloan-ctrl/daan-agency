/**
 * Páginas de servicios, giros y resultados para buscadores.
 * Solo datos reales: cifras de Ads Manager que ya están en la página principal y clientes del portafolio.
 * Para agregar una página: añade un objeto aquí. La ruta, el sitemap y los enlaces del footer salen solos.
 */

export type SeoSection =
  | { kind: "list"; h2: string; items: string[] }
  | { kind: "text"; h2: string; paragraphs: string[] }
  | { kind: "metrics"; h2: string }
  | { kind: "work"; h2: string; pieces: string[] }
  | { kind: "web"; h2: string; paragraphs: string[] }
  | { kind: "process"; h2: string }
  | { kind: "clients"; h2: string; clients: string[] };

export type SeoPage = {
  group: "servicios" | "giros" | "resultados";
  slug: string;
  /** Texto del enlace: el nombre del servicio o giro */
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  sections: SeoSection[];
};

export const PROCESS = [
  { t: "Entendemos tu negocio", d: "Qué vendes, a quién, cuánto vale un cliente y dónde se está perdiendo la venta hoy." },
  { t: "Diseñamos la estrategia", d: "Mensajes, formatos y canales. Antes de grabar un segundo, sabemos qué tiene que lograr cada pieza." },
  { t: "Creamos el contenido", d: "Producción, fotografía, video y diseño pensados para detener el scroll y explicar por qué tú." },
  { t: "Lanzamos campañas", d: "Anuncios con objetivo claro: mensajes, leads o ventas. Presupuesto puesto donde responde." },
  { t: "Medimos y optimizamos", d: "Leemos los números, cortamos lo que no funciona y escalamos lo que sí." },
];

export const ALL_CLIENTS = ["House Amelie Blanch", "Hair Magic", "Kónet Barber Shop", "Texas Ribs", "Clinipod", "Cabañas ZiraLago", "Expo Eléctrica"];

const BARBERIA =
  "En una sola campaña de barbería generamos 463 conversaciones en 30 días (del 31 de octubre al 29 de noviembre de 2026), a $3.49 por conversación. Datos tomados de Ads Manager.";

export const seoPages: SeoPage[] = [
  {
    group: "servicios",
    slug: "meta-ads",
    name: "Meta Ads",
    title: "Agencia de Meta Ads en CDMX: Facebook e Instagram | DAAN",
    description:
      "Anuncios de Facebook e Instagram en CDMX para mensajes, citas y ventas. En una campaña de barbería: 463 conversaciones a $3.49 cada una. +40 marcas ya pautan.",
    h1: "Anuncios de Meta (Facebook e Instagram) en CDMX",
    intro: [
      "Meta Ads es nuestro servicio principal. Diseñamos, lanzamos y optimizamos campañas de Facebook e Instagram para negocios de Ciudad de México que ya están vendiendo y quieren más mensajes, citas y ventas.",
      "Más de 40 marcas ya pautan con nosotros. Grabamos los anuncios, armamos la campaña y leemos los números cada semana para mover el presupuesto a lo que responde.",
    ],
    sections: [
      { kind: "metrics", h2: "Resultados reales en Meta Ads" },
      {
        kind: "list",
        h2: "Qué incluye el servicio de Meta Ads",
        items: [
          "Estrategia de campaña según tu objetivo: mensajes por WhatsApp, leads o ventas.",
          "Anuncios en video y foto grabados y editados por nosotros.",
          "Segmentación y presupuesto puestos donde tu cliente responde.",
          "Pruebas creativas para encontrar el anuncio que mejor convierte.",
          "Optimización continua y reportes de resultados con recomendaciones.",
        ],
      },
      { kind: "work", h2: "Anuncios que hemos producido", pieces: ["hair-magic-buen-fin", "texas-ribs-antojo", "clinipod-personaje", "expo-iluminacion-anuncio", "texas-ribs-reserva", "hair-magic-alisado"] },
      { kind: "process", h2: "Cómo trabajamos una campaña" },
      { kind: "clients", h2: "Marcas que pautan con nosotros", clients: ALL_CLIENTS },
    ],
  },
  {
    group: "servicios",
    slug: "contenido",
    name: "Contenido y reels",
    title: "Contenido y Reels para Negocios en CDMX | DAAN Agency",
    description:
      "Grabación, edición y fotografía en tu negocio en CDMX: reels, anuncios en video y foto de producto para redes y Meta Ads. +40 marcas ya pautan con nosotros.",
    h1: "Contenido y reels para negocios",
    intro: [
      "Grabamos, editamos y fotografiamos en el lugar: en la cocina, en la cabina, en el sillón. Producimos reels, anuncios en video, fotografía de producto y diseño para redes en Ciudad de México.",
      "No hacemos contenido por hacer contenido. Cada pieza tiene un objetivo: detener el scroll, explicar por qué tú y llevar a la persona a escribirte.",
    ],
    sections: [
      {
        kind: "list",
        h2: "Qué producimos",
        items: [
          "Grabación en tu negocio, con dirección de cámara e iluminación.",
          "Edición de reels y anuncios en formato vertical para Instagram y Facebook.",
          "Fotografía de producto, de platillos y de servicios.",
          "Diseño gráfico para publicaciones e historias.",
          "Calendario de contenido y publicación en tus redes.",
        ],
      },
      { kind: "work", h2: "Contenido real que hemos producido", pieces: ["rest-flameado", "amelie-rubios", "konet-fade", "spa-terapeutico", "rest-trompo", "ziralago-temporada", "amelie-cambio-look", "rest-sushi"] },
      { kind: "process", h2: "Del guion a la campaña" },
      { kind: "clients", h2: "Clientes para los que producimos", clients: ALL_CLIENTS },
    ],
  },
  {
    group: "servicios",
    slug: "paginas-web",
    name: "Páginas web",
    title: "Páginas Web y Landing Pages en CDMX | DAAN Agency",
    description:
      "Páginas web y landing pages en CDMX que convierten visitas en mensajes: rápidas, para celular, conectadas a WhatsApp y a tus campañas de Meta Ads.",
    h1: "Páginas web y landing pages",
    intro: [
      "Hacemos páginas web y landing pages que convierten visitas en mensajes. Sitios rápidos, con tu marca y pensados para celular, que es donde llega casi todo el tráfico de Instagram y Facebook.",
      "Cada página se conecta a WhatsApp y a tus campañas de Meta Ads, para que la gente que hace clic en tu anuncio llegue a un lugar que vende.",
    ],
    sections: [
      {
        kind: "list",
        h2: "Qué incluye",
        items: [
          "Landing pages para campañas de Meta Ads.",
          "Sitios para negocios de servicios y tiendas en línea.",
          "Botones y enlaces directos a WhatsApp.",
          "SEO básico: títulos, descripciones, sitemap y datos estructurados para Google.",
          "Carga rápida y diseño pensado primero para celular.",
        ],
      },
      {
        kind: "web",
        h2: "Esta página también la hicimos nosotros",
        paragraphs: [
          "El sitio que estás viendo lo diseñamos y desarrollamos en DAAN: video ligero que carga solo cuando se ve, enlaces directos a WhatsApp y SEO listo para Google.",
        ],
      },
      { kind: "process", h2: "Cómo trabajamos" },
    ],
  },
  {
    group: "giros",
    slug: "salones-y-barberias",
    name: "Salones y barberías",
    title: "Marketing para Salones y Barberías en CDMX | DAAN Agency",
    description:
      "Meta Ads y reels para salones y barberías en CDMX: grabamos en el lugar y lanzamos campañas para mensajes y citas. 463 conversaciones a $3.49 en una campaña.",
    h1: "Marketing para salones y barberías en CDMX",
    intro: [
      "Llevamos los anuncios de Meta de salones y barberías en Ciudad de México: grabamos en el lugar, editamos los reels y lanzamos campañas para mensajes y citas.",
      BARBERIA,
    ],
    sections: [
      { kind: "metrics", h2: "Resultados en una barbería" },
      { kind: "work", h2: "Reels para salones y barberías", pieces: ["amelie-rubios", "konet-fade", "hair-magic-alisado", "amelie-cambio-look", "konet-afeitado", "amelie-correccion", "hair-magic-buen-fin", "amelie-blanch-reel", "konet-barba"] },
      { kind: "process", h2: "Cómo trabajamos con tu salón o barbería" },
      { kind: "clients", h2: "Clientes", clients: ["House Amelie Blanch", "Hair Magic", "Kónet Barber Shop"] },
    ],
  },
  {
    group: "giros",
    slug: "restaurantes",
    name: "Restaurantes",
    title: "Marketing para Restaurantes en CDMX | DAAN Agency",
    description:
      "Contenido y Meta Ads para restaurantes en CDMX: foto y video de platillos, reels y campañas para llenar mesas. Trabajamos con Texas Ribs. +40 marcas ya pautan.",
    h1: "Marketing para restaurantes en CDMX",
    intro: [
      "Contenido y anuncios de Meta para restaurantes: foto y video de platillos, reels y campañas para llenar mesas.",
      "Trabajamos con Texas Ribs y restaurantes de la ciudad. Grabamos en la cocina, con el platillo recién servido, porque la comida se tiene que antojar desde la pantalla.",
    ],
    sections: [
      { kind: "work", h2: "Contenido para restaurantes", pieces: ["rest-flameado", "texas-ribs-antojo", "rest-trompo", "rest-sushi", "texas-ribs-reserva", "rest-atun", "rest-wok", "rest-tostada", "rest-corte"] },
      {
        kind: "list",
        h2: "Qué hacemos para tu restaurante",
        items: [
          "Grabación y fotografía de platillos en tu cocina.",
          "Reels para Instagram y Facebook.",
          "Campañas de Meta Ads para reservaciones, mensajes y promociones.",
          "Medición de resultados y ajustes cada semana.",
        ],
      },
      { kind: "process", h2: "Cómo trabajamos con tu restaurante" },
      { kind: "clients", h2: "Clientes", clients: ["Texas Ribs"] },
    ],
  },
  {
    group: "giros",
    slug: "clinicas",
    name: "Clínicas y spas",
    title: "Marketing para Clínicas y Spas en CDMX | DAAN Agency",
    description:
      "Campañas de Meta Ads para clínicas y spas en CDMX: contenido de servicios, reels y anuncios para agendar citas. Cliente: Clinipod. +40 marcas ya pautan.",
    h1: "Marketing para clínicas y spas en CDMX",
    intro: [
      "Campañas de Meta Ads para clínicas y spas: contenido de servicios, reels y anuncios para agendar citas.",
      "Explicamos cada servicio con claridad y sin miedo, para que la persona entienda qué le van a hacer y se anime a escribir. Cliente: Clinipod.",
    ],
    sections: [
      { kind: "work", h2: "Contenido para clínicas y spas", pieces: ["clinipod-personaje", "clinipod-cuidado", "clinipod-clinica", "spa-terapeutico", "spa-facial", "spa-espalda"] },
      {
        kind: "list",
        h2: "Qué hacemos para tu clínica o spa",
        items: [
          "Videos que explican tus servicios paso a paso.",
          "Reels y anuncios para Instagram y Facebook.",
          "Campañas de Meta Ads para mensajes y citas.",
          "Medición de resultados y optimización.",
        ],
      },
      { kind: "process", h2: "Cómo trabajamos con tu clínica" },
      { kind: "clients", h2: "Clientes", clients: ["Clinipod"] },
    ],
  },
  {
    group: "giros",
    slug: "hospedaje",
    name: "Hoteles y cabañas",
    title: "Marketing para Hoteles y Cabañas | DAAN Agency CDMX",
    description:
      "Contenido y Meta Ads para hoteles, cabañas y glamping desde CDMX: reels de temporada, recorridos en video y anuncios para reservas. Cliente: Cabañas ZiraLago.",
    h1: "Marketing para hoteles y cabañas",
    intro: [
      "Contenido y campañas para hoteles, cabañas y glamping: reels de temporada y anuncios para reservas directas.",
      "Mostramos el lugar como se vive: recorridos en video, tomas con dron e interiores, para que la persona reserve antes de visitarlo. Cliente: Cabañas ZiraLago.",
    ],
    sections: [
      { kind: "work", h2: "Contenido para hospedaje y espacios", pieces: ["ziralago-temporada", "inmobiliario-recorrido"] },
      {
        kind: "list",
        h2: "Qué hacemos para tu hotel o cabañas",
        items: [
          "Reels de temporada y de experiencias.",
          "Recorridos en video con dron e interiores.",
          "Campañas de Meta Ads para reservas directas por mensaje.",
          "Medición de resultados y ajustes por temporada.",
        ],
      },
      { kind: "process", h2: "Cómo trabajamos" },
      { kind: "clients", h2: "Clientes", clients: ["Cabañas ZiraLago"] },
    ],
  },
  {
    group: "giros",
    slug: "ecommerce",
    name: "Tiendas en línea",
    title: "Meta Ads para Tiendas en Línea en CDMX | DAAN Agency",
    description:
      "Anuncios de Meta para tiendas en línea desde CDMX: contenido de producto, campañas de ventas y medición de resultados. +40 marcas ya pautan con nosotros.",
    h1: "Meta Ads para tiendas en línea",
    intro: [
      "Anuncios de Meta para tiendas en línea: contenido de producto, campañas de ventas y medición de resultados.",
      "Producimos el contenido que hace que el producto se antoje, lanzamos la campaña con objetivo de ventas y leemos los números para escalar lo que vende.",
    ],
    sections: [
      {
        kind: "list",
        h2: "Qué hacemos para tu tienda en línea",
        items: [
          "Fotografía y video de producto.",
          "Anuncios en video para Instagram y Facebook.",
          "Campañas de Meta Ads con objetivo de ventas.",
          "Landing pages y páginas de producto conectadas a tus campañas.",
          "Medición de resultados y optimización.",
        ],
      },
      { kind: "work", h2: "Contenido de producto", pieces: ["texas-ribs-antojo", "texas-ribs-reserva", "texas-ribs-uniforme", "rest-costillas"] },
      { kind: "process", h2: "Cómo trabajamos" },
    ],
  },
  {
    group: "resultados",
    slug: "",
    name: "Resultados",
    title: "Resultados de Campañas de Meta Ads en CDMX | DAAN Agency",
    description:
      "Resultados reales de Meta Ads en CDMX: 463 conversaciones a $3.49 en una campaña de barbería. +40 marcas ya pautan con DAAN Agency. Datos de Ads Manager.",
    h1: "Resultados reales de nuestras campañas",
    intro: [
      "Aquí solo publicamos números tomados de Ads Manager. Más de 40 marcas ya pautan con nosotros.",
      BARBERIA,
    ],
    sections: [
      { kind: "metrics", h2: "Barbería: Meta Ads, últimos 30 días" },
      {
        kind: "text",
        h2: "Más casos",
        paragraphs: [
          "Este es el primer caso con números publicados. Abajo está parte del trabajo real detrás de nuestras campañas, con los clientes de nuestro portafolio.",
        ],
      },
      { kind: "work", h2: "Trabajo del portafolio", pieces: ["amelie-rubios", "texas-ribs-antojo", "konet-fade", "clinipod-personaje", "hair-magic-buen-fin", "ziralago-temporada", "expo-iluminacion-anuncio"] },
      { kind: "clients", h2: "Clientes del portafolio", clients: ALL_CLIENTS },
      { kind: "process", h2: "Cómo llegamos a esos resultados" },
    ],
  },
];

export const pagePath = (p: SeoPage) => (p.group === "resultados" ? "/resultados" : `/${p.group}/${p.slug}`);
export const findPage = (group: SeoPage["group"], slug: string) => seoPages.find((p) => p.group === group && p.slug === slug);
