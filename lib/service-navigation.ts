export const serviceSlugs = [
  "municipal-sustainability",
  "corporate-sustainability-net-zero",
  "extended-producer-responsibility",
  "environmental-carbon-credits",
  "esg-csr-reporting",
  "smart-waste-management",
  "sustainable-infrastructure",
] as const;

export function serviceHref(index: number): string {
  const slug = serviceSlugs[index];
  return slug ? `/services/sustainability-solutions/${slug}` : "/services/sustainability-solutions";
}
