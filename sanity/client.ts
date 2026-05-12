import { createClient, type SanityClient } from "next-sanity";

/** Defaults match `.env.example`; override with `.env.local` or hosting env. */
const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "hciq6il7";
const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const client: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-01-01",
  useCdn: process.env.NEXT_PUBLIC_SANITY_USE_CDN === "true",
});
