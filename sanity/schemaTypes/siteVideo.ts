import { defineField, defineType } from "sanity";

export const siteVideo = defineType({
  name: "siteVideo",
  title: "Site video",
  type: "document",
  fields: [
    defineField({
      name: "key",
      title: "Key",
      type: "string",
      description:
        "Stable identifier the site uses to look up this video. Use 'trailer' for the homepage hero, 'fundraising' for the support pitch on /project.",
      options: {
        list: [
          { title: "Trailer (homepage hero)", value: "trailer" },
          { title: "Fundraising film (/project)", value: "fundraising" },
        ],
        layout: "radio",
      },
      validation: (rule) =>
        rule.required().error("Pick which video this fills in."),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Used for the player's accessible label.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "videoFile",
      title: "Video file (MP4)",
      type: "file",
      description:
        "Upload an MP4. Web-friendly: H.264 + AAC, max ~50MB for snappy loads.",
      options: { accept: "video/mp4" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "posterImage",
      title: "Poster frame (optional)",
      type: "image",
      description:
        "Still image shown before the video plays. Defaults to a black frame if omitted.",
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "key",
      media: "posterImage",
    },
  },
});
