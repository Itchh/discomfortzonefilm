export const SITE_VIDEO_BY_KEY_QUERY = /* groq */ `
  *[_type == "siteVideo" && key == $key][0] {
    _id,
    key,
    title,
    "videoUrl": videoFile.asset->url,
    "posterUrl": posterImage.asset->url,
    "posterLqip": posterImage.asset->metadata.lqip,
    "posterDimensions": posterImage.asset->metadata.dimensions
  }
`;

export type SiteVideoDoc = {
  readonly _id: string;
  readonly key: "trailer" | "fundraising";
  readonly title: string;
  readonly videoUrl: string;
  readonly posterUrl: string | null;
  readonly posterLqip: string | null;
  readonly posterDimensions: {
    readonly width: number;
    readonly height: number;
  } | null;
};

export const GALLERY_QUERY = /* groq */ `
  *[_type == "galleryImage"] | order(order asc, _createdAt asc) {
    _id,
    alt,
    caption,
    image {
      ...,
      asset-> {
        _id,
        url,
        metadata { dimensions, lqip }
      }
    }
  }
`;

export type GalleryImageDoc = {
  readonly _id: string;
  readonly alt: string;
  readonly caption: string | null;
  readonly image: {
    readonly _type: "image";
    readonly asset: {
      readonly _id: string;
      readonly url: string;
      readonly metadata: {
        readonly dimensions: { readonly width: number; readonly height: number };
        readonly lqip: string;
      };
    };
    readonly hotspot?: {
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
    } | null;
    readonly crop?: {
      readonly top: number;
      readonly bottom: number;
      readonly left: number;
      readonly right: number;
    } | null;
  };
};
