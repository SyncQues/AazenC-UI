import Link from "next/link";
import { Badge } from "@aazenc/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@aazenc/ui/card";
import { categoryById, type CatalogComponent } from "../lib/catalog";

export function ComponentCard({ item }: { item: CatalogComponent }) {
  return (
    <Link href={`/components/${item.slug}`} className="block h-full">
      <Card padding="sm" className="h-full">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle size="sm">{item.name}</CardTitle>
            <Badge variant="outline">{item.slug}</Badge>
          </div>
          <CardDescription>{item.description}</CardDescription>
          <p className="mt-3 text-xs text-muted-foreground">
            {item.categories.map((id) => categoryById[id].name).join(" · ")}
          </p>
        </CardHeader>
      </Card>
    </Link>
  );
}
