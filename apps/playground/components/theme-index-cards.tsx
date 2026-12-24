"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@aazenc/ui/badge";
import { Button } from "@aazenc/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@aazenc/ui/card";
import { themes, useTheme, type ThemeId } from "@aazenc/themes";

const SWATCHES = [
  "--background",
  "--card",
  "--primary",
  "--secondary",
  "--muted",
  "--accent",
  "--destructive",
  "--border",
  "--chart-1",
  "--chart-2",
  "--chart-3",
] as const;

type TokenMap = Record<string, string>;

function visitStyleRules(rules: CSSRuleList, visit: (rule: CSSStyleRule) => void): void {
  for (const rule of Array.from(rules)) {
    const nested = (rule as CSSRule & { cssRules?: CSSRuleList }).cssRules;
    if (nested && nested.length > 0) {
      visitStyleRules(nested, visit);
    }
    const selector = (rule as CSSStyleRule).selectorText;
    const style = (rule as CSSStyleRule).style;
    if (selector && style) visit(rule as CSSStyleRule);
  }
}

function readThemeTokens(themeId: string, mode: "light" | "dark"): TokenMap {
  if (typeof window === "undefined") return {};
  const themeScope = new RegExp(`data-theme\\s*=\\s*["']?${themeId}["']?`);
  const out: TokenMap = {};

  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    visitStyleRules(rules, (rule) => {
      const selector = rule.selectorText;
      if (!themeScope.test(selector)) return;
      if ((mode === "dark") !== /\.dark\b/.test(selector)) return;
      const style = rule.style;
      for (let i = 0; i < style.length; i += 1) {
        const property = style.item(i);
        if (property.startsWith("--")) {
          out[property] = style.getPropertyValue(property).trim();
        }
      }
    });
  }

  return out;
}

function SwatchRow({ values }: { values: TokenMap }) {
  return (
    <div className="flex flex-wrap gap-1.5" aria-hidden="true">
      {SWATCHES.map((name) => (
        <span
          key={name}
          title={name}
          className="size-7 rounded-md border border-border"
          style={{ background: values[name] || "var(--muted)" }}
        />
      ))}
    </div>
  );
}

export function ThemeIndexCards() {
  const { mode, theme, setTheme } = useTheme();
  const [palettes, setPalettes] = useState<Record<string, TokenMap>>({});

  useEffect(() => {
    const next: Record<string, TokenMap> = {};
    for (const item of themes) {
      next[item.id] = readThemeTokens(item.id, mode);
    }
    setPalettes(next);
  }, [mode]);

  return (
    <ul className="mt-8 grid gap-4 lg:grid-cols-2">
      {themes.map((item) => {
        const values = palettes[item.id] ?? {};
        const ready = Object.keys(values).length > 0;
        return (
          <li key={item.id}>
            <Card padding="sm" className="h-full">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle>{item.label}</CardTitle>
                  <Badge variant="outline">{item.id}</Badge>
                  {theme === item.id ? <Badge variant="soft">Active</Badge> : null}
                </div>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {ready ? (
                  <SwatchRow values={values} />
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Palette preview reads from the loaded stylesheet after the page mounts.
                  </p>
                )}
                <p className="mt-3 text-xs text-muted-foreground">
                  Swatches follow {mode} mode. Open the inspector for every token.
                </p>
              </CardContent>
              <CardFooter className="gap-2">
                <Button asChild size="sm">
                  <Link
                    href={`/themes/${item.id}`}
                    onClick={() => setTheme(item.id as ThemeId)}
                  >
                    Open inspector
                  </Link>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setTheme(item.id as ThemeId)}
                >
                  Apply {item.label}
                </Button>
              </CardFooter>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
