import raw from "@/data/content.json";

export type Piece = {
  id: string;
  kind: "video" | "image";
  src: string;
  poster?: string;
  client: string;
  title: string;
  /** Texto alternativo descriptivo para buscadores y lectores de pantalla */
  alt: string;
  /** Proporción CSS, por ejemplo "9/16", "16/9", "1/1" */
  ratio: string;
};

export type Sector = { id: string; name: string; line: string; items: string[] };
export type Metric = { value: number; prefix: string; decimals: number; label: string };

type Content = {
  library: Piece[];
  hero: { peakA: string[]; peakB: string[] };
  strip: string[];
  sectors: Sector[];
  wall: string[];
  beforeAfter: { client: string; items: { id: string; label: string; before: string; after: string }[] };
  film: string[];
  services: { name: string; line: string; includes: string; media: string }[];
  process: { n: string; title: string; text: string; media: string }[];
  bts: string[];
  case: { client: string; industry: string; period: string; metrics: Metric[]; note: string };
  products: string[];
  manifesto: string[];
  band: string[];
  clientsStat: { value: number; prefix: string; label: string };
};

export const content = raw as Content;

const byId = new Map(content.library.map((p) => [p.id, p]));

/** Busca una pieza de la biblioteca. Falla en el build si el id no existe, para no publicar huecos. */
export function piece(id: string): Piece {
  const p = byId.get(id);
  if (!p) throw new Error(`Pieza no encontrada en data/content.json: ${id}`);
  return p;
}

export const pieces = (ids: string[]) => ids.map(piece);
