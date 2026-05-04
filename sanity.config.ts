import { buildLegacyTheme, defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";
import { apiVersion, dataset, projectId } from "./sanity/env";

const studioTheme = buildLegacyTheme({
  "--font-family-base": '"DM Sans", system-ui, sans-serif',
  "--font-family-monospace": '"DM Mono", "Fira Code", monospace',

  "--black": "#0a0a0a",
  "--white": "#ffffff",

  "--brand-primary": "#f97316",
  "--focus-color": "#f97316",

  "--gray-base": "#4a4a4a",
  "--gray": "#6a6a6a",

  "--component-bg": "#141414",
  "--component-text-color": "#ffffff",

  "--main-navigation-color": "#0a0a0a",
  "--main-navigation-color--inverted": "#f5f5f5",

  "--default-button-primary-color": "#f97316",
  "--default-button-success-color": "#22c55e",
  "--default-button-warning-color": "#eab308",
  "--default-button-danger-color": "#ef4444",
  "--default-button-color": "#2a2a2a",
});

export default defineConfig({
  name: "havana-studio",
  title: "Discomfort Zone",
  basePath: "/studio",
  projectId,
  dataset,
  theme: studioTheme,
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
  schema: schemaTypes,
});
