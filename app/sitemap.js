import { ALL_DOCS } from "@/lib/docs-nav";

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = "https://elementra-ui.vercel.app";
  const now = new Date();

  const staticRoutes = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/docs`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/llms.txt`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/llms-full.txt`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/r/registry.json`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
  ];

  const docRoutes = ALL_DOCS.map((doc) => ({
    url: `${baseUrl}${doc.url}`,
    lastModified: now,
    changeFrequency: doc.group === "Getting Started" ? "monthly" : "weekly",
    priority: doc.group === "Getting Started" ? 0.8 : 0.7,
  }));

  return [...staticRoutes, ...docRoutes];
}
