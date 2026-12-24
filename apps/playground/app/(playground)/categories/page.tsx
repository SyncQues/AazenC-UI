import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@aazenc/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@aazenc/ui/card";
import { categories, componentsInCategory, documentedCount } from "../../../lib/catalog";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Browse AazenC UI by catalog category. Twenty groups, from foundation primitives to charts and builders.",
};

export default function CategoriesPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-sm text-muted-foreground">Catalog</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Categories</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        The build list is twenty groups. Each page shows the documented components in that group,
        then the catalog entries that are still to build. {documentedCount()} components have a
        playground page today.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => {
          const shipped = componentsInCategory(category.id);
          return (
            <li key={category.id}>
              <Link href={`/categories/${category.id}`} className="block h-full">
                <Card padding="sm" className="h-full">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(category.number).padStart(2, "0")}
                      </span>
                      <CardTitle size="sm">{category.name}</CardTitle>
                      <Badge variant={shipped.length > 0 ? "soft" : "outline"}>
                        {shipped.length} documented
                      </Badge>
                    </div>
                    <CardDescription>{category.description}</CardDescription>
                    <p className="mt-3 text-xs text-muted-foreground">
                      {category.catalog.length} catalog entries
                    </p>
                  </CardHeader>
                </Card>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
