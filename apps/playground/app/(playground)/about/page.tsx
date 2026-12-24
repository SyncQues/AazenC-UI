import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@aazenc/ui/badge";
import { Button } from "@aazenc/ui/button";
import { themes } from "@aazenc/themes";
import { categories, documentedCount } from "../../../lib/catalog";

export const metadata: Metadata = {
  title: "About",
  description:
    "AazenC UI is a component library for product UI. Components are copied into your project, themed with tokens, and documented page by page.",
};

const facts = [
  { value: "57", label: "Components in the registry" },
  { value: String(documentedCount()), label: "Documented, with examples" },
  { value: String(themes.length), label: "Themes in the token contract" },
  { value: String(categories.length), label: "Catalog categories" },
];

const principles = [
  {
    title: "Copied in, then owned",
    body: "The CLI writes components into your project and records what it wrote. update refreshes a file only when it still matches that copy, so local edits stay yours.",
  },
  {
    title: "Variants first, className on top",
    body: "Named props carry the look. className is merged last and wins, so a one-off override does not need a new variant.",
  },
  {
    title: "Tokens for every colour",
    body: "Fills, borders, and text resolve from CSS variables. Switch theme or mode and the page repaints because nothing was hard-coded to a hex value.",
  },
  {
    title: "Charts on the same tokens",
    body: "Area, bar, line, pie, and heat map share one internal engine. They animate on the compositor and stay readable by keyboard and screen reader.",
  },
];

const packages = [
  { name: "@aazenc/ui", detail: "The components, one export per slug." },
  { name: "@aazenc/cli", detail: "init, add, list, and update." },
  { name: "@aazenc/themes", detail: "Slate, mono, and ThemeProvider." },
  { name: "@aazenc/tokens", detail: "Radii, motion, type, and the shared ramps." },
  { name: "@aazenc/animations", detail: "Shared motion CSS." },
  { name: "@aazenc/utils", detail: "cn and the focus ring." },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="max-w-3xl">
      <Badge variant="outline">AazenC UI</Badge>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        AazenC UI is a component library for product UI. The playground is the docs shell: every
        documented component, both themes, and the catalog the library is built against.
      </p>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col bg-background p-5">
            <dt className="order-2 mt-2 text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="order-1 font-display text-3xl tracking-tight">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">How it is built</h2>
        <ul className="mt-6 grid gap-4">
          {principles.map((item) => (
            <li key={item.title} className="rounded-lg border border-border p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">What lives in the repo</h2>
        <p className="mt-3 text-muted-foreground">
          This is a pnpm and Turborepo monorepo. The playground you are reading is the docs site;
          the registry is what the CLI copies from.
        </p>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {packages.map((item) => (
            <div
              key={item.name}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <p className="font-mono text-sm">{item.name}</p>
              <p className="text-sm text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">The catalog</h2>
        <p className="mt-3 text-muted-foreground">
          component.md is the build list: twenty categories, from foundation primitives through
          charts, files, and builders. A category page shows what already has a playground route
          and what is still on that list.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/categories" className="underline underline-offset-4">
            Browse categories
          </Link>
        </p>
      </section>

      <section className="mt-14 mb-8 rounded-lg border border-border bg-card p-8">
        <h2 className="text-xl font-semibold tracking-tight">Where to go next</h2>
        <p className="mt-2 text-muted-foreground">
          Install the CLI, open a component, or inspect a palette.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/getting-started">Getting started</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/components">Components</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/guides">Guides</Link>
          </Button>
        </div>
      </section>
      </div>
    </main>
  );
}
