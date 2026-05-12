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

export function formatPortfolioTags(tags) {
  return tags?.length ? tags.join(" · ") : "";
}

export function portfolioHeroSubtitle(doc) {
  const h = doc.heroSummary?.trim();
  if (h) return h;
  return portfolioTagline(doc);
}

export function portfolioTagline(doc) {
  const text = (doc.result ?? doc.solution ?? "").trim();
  if (!text) return "";
  if (text.length <= 200) return text;
  const cut = text.slice(0, 197).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut) + "…";
}

export function portfolioTeaser(doc) {
  const text = (doc.heroSummary ?? doc.result ?? doc.solution ?? "").trim();
  if (!text) return "";
  if (text.length <= 140) return text;
  const cut = text.slice(0, 137).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut) + "…";
}

const DEFAULT_OVERVIEW_HEADING = "The brief, the build, and the breakthrough.";

export function portfolioOverviewHeading(overviewHeading) {
  const h = overviewHeading?.trim();
  return h || DEFAULT_OVERVIEW_HEADING;
}

export function portfolioOverviewBody(doc) {
  const intro = doc.overviewIntro?.trim();
  if (intro) return intro;
  return portfolioOverviewIntroFallback(doc.solution ?? "");
}

function portfolioOverviewIntroFallback(solution) {
  const s = solution.trim();
  if (s.length <= 420) return s;
  return s.slice(0, 417).trimEnd() + "…";
}

export async function getPortfolioList() {
  return client.fetch(PORTFOLIO_LIST_QUERY);
}

export async function getPortfolioBySlug(slug) {
  return client.fetch(PORTFOLIO_BY_SLUG_QUERY, { slug });
}

export async function getPortfolioSlugs() {
  return client.fetch(
    `*[_type == "portfolio" && defined(slug.current)].slug.current`,
  );
}

export async function getRelatedPortfolios(slug, limit = 2) {
  const rows = await client.fetch(PORTFOLIO_RELATED_QUERY, { slug });
  return rows.slice(0, limit);
}
