import { createImageUrlBuilder } from "@sanity/image-url";

import { client } from "./client";

const builder = createImageUrlBuilder(client);

/** Build a Sanity CDN image URL from an image field / asset reference in your query result. */
export function urlFor(source) {
  return builder.image(source);
}
