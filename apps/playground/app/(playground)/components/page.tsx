import type { Metadata } from "next";
import Link from "next/link";
import { ComponentsBrowser } from "../../../components/components-browser";
import { documentedCount } from "../../../lib/catalog";

export const metadata: Metadata = {
  title: "Components",
  description:
    "Documented AazenC UI components, grouped by catalog category, with search across name, slug, and description.",
};

export default function ComponentsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-sm text-muted-foreground">Catalog</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Components</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {documentedCount()} documented components, each with a live preview and example source.
        Search by name or slug, or open a category to see the rest of the build list.
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        <Link href="/categories" className="text-foreground underline underline-offset-4">
          Browse by category
        </Link>
        {" · "}
        <Link href="/getting-started" className="text-foreground underline underline-offset-4">
          Install with the CLI
        </Link>
      </p>
      <ComponentsBrowser />
    </main>
  );
}
