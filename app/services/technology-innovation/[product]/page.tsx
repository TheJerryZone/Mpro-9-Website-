import { notFound, permanentRedirect } from "next/navigation";
const products = ["wastraq", "karbantraq", "water-resource-intelligence"] as const;
export function generateStaticParams() { return products.map((product) => ({ product })); }
export const dynamicParams = false;
export default async function Page({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  if (!products.some((entry) => entry === product)) notFound();
  permanentRedirect(`/services/technology-innovation#${product}`);
}
