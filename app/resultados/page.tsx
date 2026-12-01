import { findPage } from "@/lib/seo-pages";
import { SeoPageView, seoMetadata } from "@/components/seo/SeoPageView";

const page = findPage("resultados", "")!;
export const metadata = seoMetadata(page);

export default function Resultados() {
  return <SeoPageView page={page} />;
}
