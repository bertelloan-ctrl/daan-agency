import { notFound } from "next/navigation";
import { seoPages, findPage } from "@/lib/seo-pages";
import { SeoPageView, seoMetadata } from "@/components/seo/SeoPageView";

export const dynamicParams = false;
export const generateStaticParams = () => seoPages.filter((p) => p.group === "servicios").map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = findPage("servicios", (await params).slug);
  return p ? seoMetadata(p) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = findPage("servicios", (await params).slug);
  if (!p) notFound();
  return <SeoPageView page={p} />;
}
