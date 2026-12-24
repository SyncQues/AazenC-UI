import type { MetadataRoute } from "next";
import { themes } from "@aazenc/themes";
import { categories, components } from "../lib/catalog";
import { guides } from "../lib/guides";

const routes = [
  "",
  "/getting-started",
  "/components",
  ...components.map((item) => `/components/${item.slug}`),
  "/themes",
  // One showcase per theme, straight from the manifest, so a newly registered
  // theme is discoverable without editing this file.
  ...themes.map((item) => `/themes/${item.id}`),
  "/categories",
  ...categories.map((category) => `/categories/${category.id}`),
  "/guides",
  ...guides.map((guide) => `/guides/${guide.slug}`),
  "/about",
  "/sitemap",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: path || "/",
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.6,
  }));
}
