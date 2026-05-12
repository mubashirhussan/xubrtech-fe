import { type SanityDocument } from "next-sanity";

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

export type ServiceDocument = SanityDocument & {
  title?: string;
  name?: string;
  slug?: string;
  order?: number;
  description?: string;
  businessBenefits?: string;
  technologies?: string[];
};

export function formatTechnologies(technologies: string[] | undefined): string {
  if (!technologies?.length) return "";
  return technologies.join(" · ");
}

export async function getServices(): Promise<ServiceDocument[]> {
  return client.fetch<ServiceDocument[]>(SERVICES_QUERY);
}
