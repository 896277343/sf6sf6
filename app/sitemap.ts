import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { products } from "@/lib/sf6-content";
import { applicationPages } from "@/lib/sf6-applications";
export default function sitemap(): MetadataRoute.Sitemap { return ["/","/products","/applications","/applications/gis-maintenance-process","/applications/gis-manufacturing-process","/applications/underground-substation-sf6-process","/applications/uhv-gil-modular-gas-process","/applications/sf6-recovery-regeneration-process","/factory-quality","/resources","/resources/sf6-gas-handling","/resources/sf6-leak-detection","/sf6-calculator","/contact",...products.map(p=>`/products/${p.slug}`),...applicationPages.map(p=>`/applications/${p.slug}`)].map(path=>({url: `${siteConfig.site_domain}${path === "/" ? "" : path}`, changeFrequency: "monthly" as const, priority: path === "/" ? 1 : path.startsWith("/products") ? .9 : path.startsWith("/applications/") ? .8 : .7})); }
