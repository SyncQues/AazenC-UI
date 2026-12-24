import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@aazenc/ui/badge";
import { Button } from "@aazenc/ui/button";
import { CodeBlock } from "@aazenc/ui/code-block";
import { getGuide, guides } from "../../../../lib/guides";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  return {
    title: guide?.title ?? "Guide",
    description: guide?.summary,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const index = guides.findIndex((item) => item.slug === guide.slug);
  const previous = index > 0 ? guides[index - 1] : undefined;
  const next = index < guides.length - 1 ? guides[index + 1] : undefined;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="max-w-3xl">
      <p className="text-sm text-muted-foreground">
        <Link href="/guides" className="underline underline-offset-4">
          Guides
        </Link>
      </p>
      <div className="mt-4">
        <Badge variant="outline">{guide.audience}</Badge>
      </div>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{guide.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{guide.summary}</p>

      {guide.sections.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
          <div className="mt-4 space-y-4">
            {section.body.map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {section.code ? (
              <CodeBlock
                code={section.code.source}
                language={section.code.language}
                filename={section.code.filename}
                showLines
              />
            ) : null}
          </div>
        </section>
      ))}

      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">Related</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {guide.related.map((item) => (
            <li key={item.href}>
              <Button asChild variant="outline" size="sm">
                <Link href={item.href}>{item.label}</Link>
              </Button>
            </li>
          ))}
        </ul>
      </section>

      <nav
        aria-label="Adjacent guides"
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
      >
        {previous ? (
          <Link href={`/guides/${previous.slug}`} className="text-sm underline underline-offset-4">
            {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/guides/${next.slug}`} className="text-sm underline underline-offset-4">
            {next.title}
          </Link>
        ) : (
          <span />
        )}
      </nav>
      </div>
    </main>
  );
}
