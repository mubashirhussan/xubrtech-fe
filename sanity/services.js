import { client } from "./client";

export const SERVICES_QUERY = `*[
  _type == "service"
  && defined(slug.current)
] | order(order asc) {
  _id,
  title,
  name,
  "slug": slug.current,
  order,
  description,
  businessBenefits,
  technologies
}`;

export function formatTechnologies(technologies) {
  if (!technologies?.length) return "";
  return technologies.join(" · ");
}

export async function getServices() {
  return client.fetch(SERVICES_QUERY);
}
