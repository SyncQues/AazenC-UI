"use client";

import { useMemo, useState } from "react";
import { Input } from "@aazenc/ui/input";
import { Label } from "@aazenc/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@aazenc/ui/select";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@aazenc/ui/empty";
import { ComponentCard } from "./component-card";
import {
  categories,
  components,
  type CatalogComponent,
  type CategoryId,
} from "../lib/catalog";

function matches(item: CatalogComponent, query: string, category: CategoryId | "all") {
  if (category !== "all" && !item.categories.includes(category)) return false;
  if (!query) return true;
  const haystack = `${item.name} ${item.slug} ${item.description}`.toLowerCase();
  return haystack.includes(query);
}

export function ComponentsBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const normalized = query.trim().toLowerCase();

  const visible = useMemo(
    () => components.filter((item) => matches(item, normalized, category)),
    [normalized, category],
  );

  const grouped = useMemo(() => {
    return categories
      .map((entry) => ({
        category: entry,
        items: visible.filter((item) =>
          category === "all" ? item.categories[0] === entry.id : item.categories.includes(entry.id),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [visible, category]);

  return (
    <div>
      <div className="mt-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-end">
        <div className="grid gap-2">
          <Label htmlFor="component-search">Search</Label>
          <Input
            id="component-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Button, overlay, token…"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="component-category">Category</Label>
          <Select
            value={category}
            onValueChange={(value) => setCategory(value as CategoryId | "all")}
          >
            <SelectTrigger id="component-category">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((entry) => (
                <SelectItem key={entry.id} value={entry.id}>
                  {entry.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {visible.length} of {components.length} documented components
      </p>

      {visible.length === 0 ? (
        <Empty className="mt-8">
          <EmptyHeader>
            <EmptyTitle>No components match</EmptyTitle>
            <EmptyDescription>
              Try a shorter search, or switch the category back to all.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        grouped.map((group) => (
          <section key={group.category.id} className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold tracking-tight">
                {group.category.name}
              </h2>
              <a
                href={`/categories/${group.category.id}`}
                className="text-sm text-muted-foreground underline underline-offset-4"
              >
                Open category
              </a>
            </div>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.slug}>
                  <ComponentCard item={item} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
