import type { MetadataRoute } from "next";

const site = "https://pashupati-academic-portfolio-hkfe.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/research", "/publications", "/teaching", "/service", "/contact"].map((p) => ({ url: site + p }));
}
