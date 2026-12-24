import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@aazenc/ui/badge";
import { Button } from "@aazenc/ui/button";
import { themes } from "@aazenc/themes";
import { ThemeIndexCards } from "../../../components/theme-index-cards";

export const metadata: Metadata = {
  title: "Themes",
  description:
    "Every palette in the AazenC token contract. Each theme has a live inspector that reads values out of the cascade.",
};

const steps = [
  {
    title: "A theme sets the values",
    body: "Slate and mono define the same token names. Switching theme rewrites those values on the document.",
  },
  {
    title: "A mode flips light and dark",
    body: "Light and dark live on the same theme. The provider writes a class; the stylesheet already contains both modes.",
  },
  {
    title: "Components read the cascade",
    body: "Fills, borders, and text resolve from CSS variables, so a switch repaints the page in place.",
  },
];

export default function ThemesPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-sm text-muted-foreground">Foundation</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Themes</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {themes.length} palettes share one token contract. Each inspector is live: swatches bind
        to the CSS variables they name, and the values are read back out of the cascade.
      </p>

      <ol className="mt-8 grid gap-4 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-lg border border-border p-5">
            <p className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-2 font-semibold">{step.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Badge variant="outline">Token contract</Badge>
        <p className="text-sm text-muted-foreground">
          Apply a palette here, or open its inspector for every token, recipe, and light/dark pair.
        </p>
      </div>

      <ThemeIndexCards />

      <section className="mt-14 rounded-lg border border-border bg-card p-8">
        <h2 className="text-xl font-semibold tracking-tight">Wire a theme into an app</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Getting started covers the stylesheet import and ThemeProvider. The theming guide walks
          through tokens, mode, and reading a variable in your own CSS.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/guides/theming">Read the theming guide</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/getting-started">Getting started</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/components/theme-selector">Theme selector</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
