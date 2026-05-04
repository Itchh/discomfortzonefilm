import type { SchemaTypeDefinition } from "sanity";
import { galleryImage } from "./galleryImage";
import { siteVideo } from "./siteVideo";

export const schemaTypes: { types: SchemaTypeDefinition[] } = {
  types: [galleryImage, siteVideo],
};
