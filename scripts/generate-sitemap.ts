// Writes public/sitemap.xml from the curriculum, so it always lists the live pathways and courses.
import { writeFileSync } from "node:fs";
import { buildSitemapXml } from "../src/lib/seo";

const today = new Date().toISOString().slice(0, 10);
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), buildSitemapXml(today));
console.log("Wrote public/sitemap.xml");
