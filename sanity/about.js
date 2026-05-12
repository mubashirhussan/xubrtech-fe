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

export async function getAboutPage() {
  return client.fetch(ABOUT_PAGE_QUERY);
}
