import { client } from "./client";

export const PORTFOLIO_LIST_QUERY = `*[
  _type == "portfolio"
  && defined(slug.current)
] | order(orderNumber asc) {
  _id,
  orderNumber,
  tags,
  title,
  "slug": slug.current,
  stats[]{ value, label },
  heroSummary,
  problem,
  solution,
  result,
  caseStudyLink
}`;

export const PORTFOLIO_BY_SLUG_QUERY = `*[
  _type == "portfolio"
  && slug.current == $slug
][0]{
  _id,
  orderNumber,
  tags,
  title,
  "slug": slug.current,
  stats[]{ value, label },
  heroSummary,
  overviewHeading,
  overviewIntro,
  problem,
  solution,
  result,
  caseStudyLink,
  "relatedProjects": relatedProjects[]->{
    _id,
    title,
    "slug": slug.current,
    tags,
    heroSummary
  }
}`;

export const PORTFOLIO_RELATED_QUERY = `*[
  _type == "portfolio"
  && defined(slug.current)
  && slug.current != $slug
] | order(orderNumber asc) {
  _id,
  orderNumber,
  tags,
  title,
  "slug": slug.current,
  heroSummary,
  result,
  solution
}`;

export type PortfolioStat = {
  value: string;
  label: string;
};

/** Resolved reference row from `relatedProjects[]->` */
export type PortfolioRelatedCard = {
  _id: string;
  title: string;
  slug: string;
  tags: string[];
  heroSummary?: string | null;
};

export type PortfolioDocument = {
  _id: string;
  orderNumber: number;
  tags: string[];
  title: string;
  slug: string;
  stats: PortfolioStat[];
  heroSummary?: string | null;
  overviewHeading?: string | null;
  overviewIntro?: string | null;
  problem: string;
  solution: string;
  result: string;
  caseStudyLink?: string | null;
  relatedProjects?: PortfolioRelatedCard[] | null;
};

/** Fallback related fetch (when `relatedProjects` empty / legacy docs). */
export type PortfolioRelated = Pick<
  PortfolioDocument,
  "_id" | "orderNumber" | "tags" | "title" | "slug" | "result" | "solution"
> & {
  heroSummary?: string | null;
};

export function formatPortfolioTags(tags: string[] | undefined): string {
  return tags?.length ? tags.join(" · ") : "";
}

/** Hero paragraph under title — prefers CMS `heroSummary`. */
export function portfolioHeroSubtitle(doc: {
  heroSummary?: string | null;
  result?: string | null;
  solution?: string | null;
}): string {
  const h = doc.heroSummary?.trim();
  if (h) return h;
  return portfolioTagline(doc);
}

/** Meta + fallback tagline when `heroSummary` absent. */
export function portfolioTagline(doc: {
  result?: string | null;
  solution?: string | null;
}): string {
  const text = (doc.result ?? doc.solution ?? "").trim();
  if (!text) return "";
  if (text.length <= 200) return text;
  const cut = text.slice(0, 197).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut) + "…";
}

/** Card teasers — prefers `heroSummary` (e.g. related cards, home). */
export function portfolioTeaser(doc: {
  heroSummary?: string | null;
  result?: string | null;
  solution?: string | null;
}): string {
  const text = (doc.heroSummary ?? doc.result ?? doc.solution ?? "").trim();
  if (!text) return "";
  if (text.length <= 140) return text;
  const cut = text.slice(0, 137).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut) + "…";
}

const DEFAULT_OVERVIEW_HEADING = "The brief, the build, and the breakthrough.";

export function portfolioOverviewHeading(
  overviewHeading: string | null | undefined,
): string {
  const h = overviewHeading?.trim();
  return h || DEFAULT_OVERVIEW_HEADING;
}

/** Overview intro — prefers CMS `overviewIntro`, else trimmed solution excerpt. */
export function portfolioOverviewBody(doc: {
  overviewIntro?: string | null;
  solution?: string | null;
}): string {
  const intro = doc.overviewIntro?.trim();
  if (intro) return intro;
  return portfolioOverviewIntroFallback(doc.solution ?? "");
}

function portfolioOverviewIntroFallback(solution: string): string {
  const s = solution.trim();
  if (s.length <= 420) return s;
  return s.slice(0, 417).trimEnd() + "…";
}

export async function getPortfolioList(): Promise<PortfolioDocument[]> {
  return client.fetch<PortfolioDocument[]>(PORTFOLIO_LIST_QUERY);
}

export async function getPortfolioBySlug(
  slug: string,
): Promise<PortfolioDocument | null> {
  return client.fetch<PortfolioDocument | null>(PORTFOLIO_BY_SLUG_QUERY, {
    slug,
  });
}

export async function getPortfolioSlugs(): Promise<string[]> {
  return client.fetch<string[]>(
    `*[_type == "portfolio" && defined(slug.current)].slug.current`,
  );
}

export async function getRelatedPortfolios(
  slug: string,
  limit = 2,
): Promise<PortfolioRelated[]> {
  const rows = await client.fetch<PortfolioRelated[]>(PORTFOLIO_RELATED_QUERY, {
    slug,
  });
  return rows.slice(0, limit);
}
