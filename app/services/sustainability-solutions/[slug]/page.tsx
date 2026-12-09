import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "../../../../components/services/ServiceDetail";
import { solutions } from "../../../../lib/content";
import { serviceSlugs, serviceHref } from "../../../../lib/service-navigation";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return serviceSlugs.map((slug) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const index = serviceSlugs.findIndex((entry) => entry === slug);
  if (index < 0) notFound();
  return { title: solutions[index].title.en, description: solutions[index].summary.en, alternates: { canonical: serviceHref(index) } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const index = serviceSlugs.findIndex((entry) => entry === slug);
  if (index < 0) notFound();
  return <ServiceDetail index={index} />;
}
