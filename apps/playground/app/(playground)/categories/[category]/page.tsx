import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@aazenc/ui/badge";
import { Button } from "@aazenc/ui/button";
import { ComponentCard } from "../../../../components/component-card";
import {
  categories,
  categoryById,
  componentsInCategory,
  isCategoryId,
} from "../../../../lib/catalog";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!isCategoryId(category)) return { title: "Category" };
  const match = categoryById[category];
  return {
    title: match.name,
    description: match.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isCategoryId(category)) notFound();

  const match = categoryById[category];
  const shipped = componentsInCategory(match.id);
  const shippedNames = new Set(shipped.map((item) => item.name.toLowerCase()));
  const remaining = match.catalog.filter((name) => {
    const key = name.toLowerCase();
    if (shippedNames.has(key)) return false;
    return !shipped.some((item) => key.includes(item.name.toLowerCase()));
  });

  const index = categories.findIndex((item) => item.id === match.id);
  const previous = index > 0 ? categories[index - 1] : undefined;
  const next = index < categories.length - 1 ? categories[index + 1] : undefined;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-sm text-muted-foreground">
        <Link href="/categories" className="underline underline-offset-4">
          Categories
        </Link>
        <span aria-hidden="true"> / </span>
        {String(match.number).padStart(2, "0")}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{match.name}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{match.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Badge variant="soft">{shipped.length} documented</Badge>
        <Badge variant="outline">{match.catalog.length} catalog entries</Badge>
      </div>

      {shipped.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Documented</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {shipped.map((item) => (
              <li key={item.slug}>
                <ComponentCard item={item} />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="mt-10 rounded-lg border border-border bg-card p-6">
          <h2 className="font-semibold">Nothing documented in this group yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The catalog still lists the entries below. Nearby primitives already ship, and the
            form, overlay, and layout categories are the usual starting point.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild size="sm">
              <Link href="/components">Browse components</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href="/categories/foundation">Foundation</Link>
            </Button>
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-lg font-semibold tracking-tight">Catalog</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Every name from the build list for this group. Documented components open from the cards
          above when a playground page exists.
        </p>
        <ul className="mt-4 columns-1 gap-x-8 text-sm sm:columns-2">
          {match.catalog.map((name) => (
            <li key={name} className="break-inside-avoid border-b border-border py-2">
              {name}
            </li>
          ))}
        </ul>
        {remaining.length > 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            {remaining.length} catalog {remaining.length === 1 ? "entry is" : "entries are"} still
            waiting on a dedicated component.
          </p>
        ) : null}
      </section>

      <nav
        aria-label="Adjacent categories"
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
      >
        {previous ? (
          <Link href={`/categories/${previous.id}`} className="text-sm underline underline-offset-4">
            {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/categories/${next.id}`} className="text-sm underline underline-offset-4">
            {next.name}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
