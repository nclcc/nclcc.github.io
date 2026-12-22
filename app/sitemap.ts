import type { MetadataRoute } from "next";

const SITE_URL = "https://complexalabs.org";

export const dynamic = "force-static";

const routes = [
  "",
  "/experience/",
  "/experience/partyclick/",
  "/experience/political-transparency-text-analysis/",
  "/experience/campaign-engagement-topics/",
  "/experience/climpact/",
  "/experience/staffing-cltv-nbp/",
  "/experience/automotive-nlp/",
  "/experience/macro-scenario-simulation/",
  "/experience/spark-pipeline-rearch/",
  "/experience/air-pollution-hia/",
  "/posts/",
  "/posts/welcome/",
  "/posts/no-single-study-has-the-answer/",
  "/posts/recommender-is-an-intervention/",
  "/posts/when-review-amplifies-error/",
  "/philosophy/",
];

const italianRouteOverrides: Record<string, string> = {
  "/posts/when-review-amplifies-error/": "/posts/quando-la-revisione-amplifica-lerrore/",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) => {
    const englishUrl = `${SITE_URL}${route || "/"}`;
    const italianPath = italianRouteOverrides[route] ?? (route || "/");
    const italianUrl = `${SITE_URL}/it${italianPath}`;

    return [
      {
        url: englishUrl,
        changeFrequency: route.startsWith("/posts/") ? "monthly" : "yearly",
        priority: route === "" ? 1 : 0.8,
        alternates: { languages: { en: englishUrl, it: italianUrl } },
      },
      {
        url: italianUrl,
        changeFrequency: route.startsWith("/posts/") ? "monthly" : "yearly",
        priority: route === "" ? 0.9 : 0.7,
        alternates: { languages: { en: englishUrl, it: italianUrl } },
      },
    ];
  });
}
