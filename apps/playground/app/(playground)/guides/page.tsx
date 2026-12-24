import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@aazenc/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@aazenc/ui/card";
import { guides } from "../../../lib/guides";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Practical guides for theming, installing, composing forms and overlays, charts, and accessibility.",
};

export default function GuidesPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-sm text-muted-foreground">Docs</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Guides</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Short reads that sit beside the component pages. Start with getting started if you have
        not installed the CLI yet, then pick the guide that matches the screen you are building.
      </p>
      <p className="mt-4 text-sm">
        <Link href="/getting-started" className="underline underline-offset-4">
          Getting started
        </Link>
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/guides/${guide.slug}`} className="block h-full">
              <Card padding="sm" className="h-full">
                <CardHeader>
                  <Badge variant="outline">{guide.audience}</Badge>
                  <CardTitle size="sm" className="mt-3">
                    {guide.title}
                  </CardTitle>
                  <CardDescription>{guide.summary}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
