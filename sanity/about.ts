import { client } from "./client";

export const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]{
  _id,
  heroBadge,
  heroHeadline,
  heroHeadlineHighlight,
  heroDescription,
  missionTag,
  missionTitle,
  missionDescription,
  visionTag,
  visionTitle,
  visionDescription,
  expertiseBadge,
  expertiseHeadline,
  expertiseDescription,
  expertiseItems,
  principlesBadge,
  principlesHeadline,
  "principles": principles[] | order(order asc) {
    _key,
    order,
    title,
    description
  }
}`;

export type AboutPrinciple = {
  _key?: string;
  order: number;
  title: string;
  description: string;
};

export type AboutPageDocument = {
  _id: string;
  heroBadge: string;
  heroHeadline: string;
  heroHeadlineHighlight?: string | null;
  heroDescription: string;
  missionTag: string;
  missionTitle: string;
  missionDescription: string;
  visionTag: string;
  visionTitle: string;
  visionDescription: string;
  expertiseBadge: string;
  expertiseHeadline: string;
  expertiseDescription: string;
  expertiseItems: string[];
  principlesBadge: string;
  principlesHeadline: string;
  principles: AboutPrinciple[];
};

export async function getAboutPage(): Promise<AboutPageDocument | null> {
  return client.fetch<AboutPageDocument | null>(ABOUT_PAGE_QUERY);
}
