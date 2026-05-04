"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export default function StudioPage(): React.ReactElement {
  return <NextStudio config={config} scheme="dark" />;
}
