import { notFound, permanentRedirect } from "next/navigation";
import { serviceSlugs, serviceHref } from "../../../lib/service-navigation";
import { solutions } from "../../../lib/content";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return [...new Set([...serviceSlugs, ...solutions.map((service) => service.id)])].map((slug) => ({ slug })); }
export const dynamicParams = false;
export default async function Page({ params }: Props) {
  const { slug } = await params;
  let index = serviceSlugs.findIndex((entry) => entry === slug);
  if (index < 0) index = solutions.findIndex((service) => service.id === slug);
  if (index < 0) notFound();
  permanentRedirect(serviceHref(index));
}
