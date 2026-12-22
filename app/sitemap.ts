import { serviceSlugs } from "../lib/service-navigation";

export default function sitemap() {
  const b = process.env.SITE_URL || "http://localhost:3000";
  const staticRoutes = ["", "/services", "/about", "/projects", "/contact", "/privacy-policy", "/terms-and-conditions", "/services/sustainability-solutions", "/services/technology-innovation", ...serviceSlugs.map(slug => `/services/sustainability-solutions/${slug}`)];
  return staticRoutes.map((p) => ({ url: b + p }));
}
