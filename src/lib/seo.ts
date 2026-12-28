import { canonicalCourses, canonicalPathways } from "@/data/canonical-curriculum";

/** The academy's public address. Canonical URLs and the sitemap always use it. */
export const SITE_ORIGIN = "https://learn.rauell.systems";
const BRAND = "Rauell AI Academy";
const DEFAULT_DESCRIPTION =
  "Practical AI learning built around real engineering, energy, agriculture, water, business, and community challenges.";

/** Public pages with fixed content, in sitemap order. */
const STATIC_PAGES: { path: string; title: string; description: string }[] = [
  { path: "/", title: `${BRAND} | Learn AI by Building`, description: DEFAULT_DESCRIPTION },
  { path: "/courses", title: `Courses | ${BRAND}`, description: "Browse Rauell AI Academy courses: practical AI skills for engineering, energy, agriculture, water, business and community work, one useful skill at a time." },
  { path: "/pathways", title: `Learning pathways | ${BRAND}`, description: "Follow a Rauell AI Academy learning pathway: a clear route of courses from curious about AI to capable of using it in real projects." },
  { path: "/explore", title: `Explore the Academy | ${BRAND}`, description: "Explore the Rauell AI Academy catalogue and find the right course, pathway or lab to begin with." },
  { path: "/labs", title: `Practical AI labs | ${BRAND}`, description: "Practical AI labs from Rauell AI Academy: learn by testing, making and reflecting on real problems." },
  { path: "/resources", title: `Resources | ${BRAND}`, description: "Rauell AI Academy resources: checklists for checking AI output for sources, logic, quantities, privacy and compliance." },
];

/** Signed-in, admin and account pages that must never be indexed. */
const PRIVATE_PREFIXES = ["/admin", "/account", "/my-learning", "/instructor", "/sign-in", "/register", "/forgot-password", "/reset-password", "/assessments", "/projects", "/verify"];

export interface PageHead {
  title: string;
  description: string;
  canonical: string;
  robots: "index, follow" | "noindex, nofollow";
}

/** Title, description, canonical URL and robots value for a route path. */
export function pageHead(pathname: string): PageHead {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const canonical = `${SITE_ORIGIN}${path}`;
  const isPrivate = PRIVATE_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`) || path.startsWith(`${p}.`));
  const robots = isPrivate ? "noindex, nofollow" : "index, follow";

  const fixed = STATIC_PAGES.find((p) => p.path === path);
  if (fixed) return { title: fixed.title, description: fixed.description, canonical, robots };

  const course = path.match(/^\/courses\/([^/]+)(?:\/lessons\/([^/]+))?$/);
  if (course) {
    const found = canonicalCourses.find((c) => c.slug === course[1]);
    if (found) return { title: `${found.title} | ${BRAND}`, description: found.summary || found.description, canonical, robots };
  }
  const pathway = path.match(/^\/pathways\/([^/]+)$/);
  if (pathway) {
    const found = canonicalPathways.find((p) => p.slug === pathway[1]);
    if (found) return { title: `${found.title} pathway | ${BRAND}`, description: found.description, canonical, robots };
  }
  return { title: STATIC_PAGES[0].title, description: DEFAULT_DESCRIPTION, canonical, robots };
}

/** The sitemap: public pages, then every pathway and course. */
export function buildSitemapXml(lastmod: string): string {
  const paths = [
    ...STATIC_PAGES.map((p) => p.path),
    ...canonicalPathways.map((p) => `/pathways/${p.slug}`),
    ...canonicalCourses.map((c) => `/courses/${c.slug}`),
  ];
  const urls = paths
    .map((p) => `  <url>\n    <loc>${SITE_ORIGIN}${p}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
