import type { Metadata } from "next";
import Link from "next/link";
import { themes } from "@aazenc/themes";
import { categories, components } from "../../../lib/catalog";
import { guides } from "../../../lib/guides";

export const metadata: Metadata = { title: "Sitemap" };

const sections = [
  {
    title: "Start",
    routes: ["/", "/getting-started", "/about", "/sitemap"],
  },
  {
    title: "Components",
    routes: ["/components", ...components.map((item) => `/components/${item.slug}`)],
  },
  {
    title: "Categories",
    routes: ["/categories", ...categories.map((category) => `/categories/${category.id}`)],
  },
  {
    title: "Themes",
    routes: ["/themes", ...themes.map((item) => `/themes/${item.id}`)],
  },
  {
    title: "Guides",
    routes: ["/guides", ...guides.map((guide) => `/guides/${guide.slug}`)],
  },
];

export default function SitemapPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Sitemap</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Every docs route in the playground, including categories, guides, and one inspector per
        theme.
      </p>
      {sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight">{section.title}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {section.routes.map((href) => (
              <li key={href}>
                <Link href={href} className="underline underline-offset-4">
                  {href}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
