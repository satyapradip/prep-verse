import { challengePath, guidePath } from "./share.ts";
export const pages = {
  challenge: {
    path: challengePath,
    title: "Placement challenge 01 · Prepverse",
    description:
      "Try three questions in SQL, aptitude and binary search. Choose your pace, then challenge a friend with the same set.",
  },
  guide: {
    path: guidePath,
    title: "COUNT(*) vs COUNT(column) after a LEFT JOIN · Prepverse",
    description:
      "Trace a small SQL report to see why an empty group can show one row and how to count real matches instead.",
  },
};
type PageKey = keyof typeof pages;
type Settings = { release?: string; origin?: string; approved?: string };
export function approvedURLs(settings: Settings) {
  const urls = new Map<PageKey, string>();
  if (settings.release !== "production" || !settings.origin) return urls;
  let origin: URL;
  try {
    origin = new URL(settings.origin);
  } catch {
    return urls;
  }
  if (
    origin.protocol !== "https:" ||
    origin.origin !== settings.origin.replace(/\/$/, "") ||
    !/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(origin.hostname) ||
    /\.(local|localhost|internal|invalid)$/.test(origin.hostname)
  )
    return urls;
  const approved = settings.approved?.split(",").map((s) => s.trim()) ?? [];
  for (const name of ["guide", "challenge"] as const) {
    if (approved.includes(name))
      urls.set(name, new URL(pages[name].path, origin).href);
  }
  return urls;
}
export const publicURLs = approvedURLs({
  release: process.env.PREPVERSE_RELEASE,
  origin: process.env.PREPVERSE_ORIGIN,
  approved: process.env.PREPVERSE_APPROVED,
});
export function metadataFor(name: PageKey) {
  const { title, description } = pages[name],
    url = publicURLs.get(name);
  return {
    title,
    description,
    robots: { index: !!url, follow: !!url },
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title,
      description,
      type: "website" as const,
      ...(url ? { url } : {}),
    },
    twitter: { card: "summary" as const, title, description },
  };
}
