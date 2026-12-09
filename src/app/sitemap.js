import { SITE_URL } from "./site";
import { USE_CASES, USE_CASES_PATH } from "./components/landing/useCaseData";
import { INDUSTRIES, INDUSTRIES_PATH } from "./components/landing/industries";

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/pages/pricing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/pages/use-cases`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/pages/industries`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...USE_CASES.map((u) => ({ url: `${SITE_URL}${USE_CASES_PATH}/${u.id}`, lastModified, changeFrequency: "monthly", priority: 0.7 })),
    ...INDUSTRIES.map((i) => ({ url: `${SITE_URL}${INDUSTRIES_PATH}/${i.id}`, lastModified, changeFrequency: "monthly", priority: 0.7 })),
    { url: `${SITE_URL}/pages/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/pages/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/pages/refund`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
