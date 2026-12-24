export interface GuideSection {
  title: string;
  body: string[];
  code?: { filename: string; language: "tsx" | "css" | "bash"; source: string };
}

export interface Guide {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  sections: GuideSection[];
  related: { href: string; label: string }[];
}

export const guides: Guide[] = [
  {
    slug: "theming",
    title: "Theming with tokens",
    summary:
      "Colour is a CSS variable. A theme sets the values, a mode flips light and dark, and every component reads the cascade.",
    audience: "Anyone wiring AazenC into an app",
    sections: [
      {
        title: "What a theme owns",
        body: [
          "A theme is a named set of CSS custom properties: surfaces, text, actions, status, borders, charts, and the button recipes. The token names are the contract. Slate and mono both define the same names; only the values change.",
          "Light and dark are a mode on the same theme. Switching mode does not load a second palette file. The provider writes data-theme and a dark class on the document, and the stylesheet already contains both modes.",
        ],
      },
      {
        title: "Wrap the app once",
        body: [
          "ThemeProvider owns the active theme, mode, and material, and persists them. Components below it follow automatically because they never hard-code a hex value.",
        ],
        code: {
          filename: "providers.tsx",
          language: "tsx",
          source: `"use client";

import { ThemeProvider } from "@aazenc/themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="slate" defaultMode="light">
      {children}
    </ThemeProvider>
  );
}`,
        },
      },
      {
        title: "Read a token in your own CSS",
        body: [
          "Use the same variables the components use. A one-off surface in product code should still resolve from --card or --muted, so a theme switch repaints it with everything else.",
        ],
        code: {
          filename: "panel.css",
          language: "css",
          source: `.panel {
  background: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
}`,
        },
      },
      {
        title: "Inspect a palette",
        body: [
          "Each theme has a live inspector. Swatches bind to the variables they name, and the values next to them are read back out of the cascade, so switching theme or mode rewrites the page in place.",
        ],
      },
    ],
    related: [
      { href: "/themes", label: "Theme index" },
      { href: "/components/theme-selector", label: "Theme selector" },
      { href: "/getting-started", label: "Getting started" },
    ],
  },
  {
    slug: "variants-and-classname",
    title: "Variants, then className",
    summary:
      "Named props carry the look. className is the escape hatch, merged last, so a one-off override does not need a new variant.",
    audience: "People composing screens",
    sections: [
      {
        title: "Start from the axes",
        body: [
          "variant, size, shape, width, and align are the named presets. They keep a product consistent because every Save button is the same Save button.",
          "When a preset does not cover the case, pass className. The caller's classes are merged last with tailwind-merge, so a conflicting utility wins.",
        ],
        code: {
          filename: "example.tsx",
          language: "tsx",
          source: `<Button size="default" className="h-12 px-10">
  Save changes
</Button>
<Card className="max-w-sm" />`,
        },
      },
      {
        title: "Roots that render no element",
        body: [
          "Dialog, Popover, Tooltip, Drawer, Sheet, HoverCard, DropdownMenu, and ContextMenu are context providers. They take no className. Style the Trigger or the Content.",
          "Accordion and Collapsible roots do render a div, so they take className like everything else.",
        ],
      },
      {
        title: "Three layers",
        body: [
          "className styles one instance. variant and size select a named preset. Tokens style the whole product. Reach for the smallest layer that solves the case.",
        ],
      },
    ],
    related: [
      { href: "/components/button", label: "Button" },
      { href: "/components", label: "Component catalog" },
      { href: "/about", label: "About the library" },
    ],
  },
  {
    slug: "cli-and-updates",
    title: "CLI, copy-in, and updates",
    summary:
      "The CLI writes components into your project and records what it wrote. update refreshes a file only when it still matches that copy.",
    audience: "People installing or upgrading",
    sections: [
      {
        title: "You own the files",
        body: [
          "add copies source into the directory init chose. There is no runtime package to keep in step with. Edit the copy freely.",
          "init writes aazenc.json and the theme stylesheet. A components.json that belongs to another tool is left alone, so both can share a project.",
        ],
        code: {
          filename: "terminal",
          language: "bash",
          source: `npx @aazenc/cli@latest init
npx @aazenc/cli@latest add button card dialog
npx @aazenc/cli@latest list --installed`,
        },
      },
      {
        title: "Where files land",
        body: [
          "If the project has no UI folder, init creates components/ui, or src/components/ui in a src project. If a UI folder already exists, AazenC goes beside it, for example components/aazenc-ui. Pass --ui to choose the directory yourself.",
        ],
      },
      {
        title: "Updating without losing edits",
        body: [
          "update rewrites a file only when its current content still matches the hash recorded at install. Local edits are skipped. Pass --overwrite to take the newer version regardless.",
        ],
        code: {
          filename: "terminal",
          language: "bash",
          source: `npx @aazenc/cli@latest update
npx @aazenc/cli@latest update button --overwrite`,
        },
      },
    ],
    related: [
      { href: "/getting-started", label: "Getting started" },
      { href: "/components", label: "Component catalog" },
    ],
  },
  {
    slug: "forms",
    title: "Building a form",
    summary:
      "Label, field, and the control that holds the value. Native types stay native, and invalid is a prop on the field.",
    audience: "People assembling settings and checkout screens",
    sections: [
      {
        title: "One field, many types",
        body: [
          "Input covers password, search, email, number, and the rest through the native type attribute. Textarea is that same field with a shape. Select is the pill; multi-select adds search and tags on that same chrome.",
        ],
      },
      {
        title: "Label every control",
        body: [
          "Pair Label with the field it names. Required adds a mark on the caption. Checkbox, switch, and toggle are the boolean answers; toggle group holds several at once.",
        ],
        code: {
          filename: "email-field.tsx",
          language: "tsx",
          source: `<div className="grid gap-2">
  <Label htmlFor="email" required>
    Email
  </Label>
  <Input id="email" type="email" autoComplete="email" />
</div>`,
        },
      },
      {
        title: "Dates and files",
        body: [
          "Calendar is the month grid. Date, range, month, time, and date-time pickers share one pill trigger. File upload is one dashed drop zone.",
        ],
      },
    ],
    related: [
      { href: "/categories/form", label: "Form category" },
      { href: "/components/input", label: "Input" },
      { href: "/components/calendar", label: "Calendar" },
    ],
  },
  {
    slug: "overlays",
    title: "Dialogs, drawers, and menus",
    summary:
      "Pick the overlay by how it should leave: a modal decision, a sheet from an edge, or a menu anchored to a trigger.",
    audience: "People adding interruptions and menus",
    sections: [
      {
        title: "Dialog for a decision",
        body: [
          "Dialog is one panel. kind=\"alert\" uses the same chrome for a confirmation. Size and padding are props. Mount the trigger and the content as children of the root.",
        ],
      },
      {
        title: "Drawer and sheet",
        body: [
          "Drawer is the sheet with a handle, a scrolling body, and an action row. Sheet docks to any edge, right by default, with no handle and no drag. Use Drawer when a swipe should close it.",
        ],
      },
      {
        title: "Menus and hints",
        body: [
          "Dropdown and context menu share one panel. Popover is the same radius, for content that is not a menu. Tooltip is the inverse bubble; wrap the app in TooltipProvider. Hover card opens on hover and focus and stays open under the pointer.",
        ],
      },
    ],
    related: [
      { href: "/categories/overlay", label: "Overlay category" },
      { href: "/components/dialog", label: "Dialog" },
      { href: "/components/drawer", label: "Drawer" },
    ],
  },
  {
    slug: "charts",
    title: "Charts without a charting library",
    summary:
      "Area, bar, line, pie, and heat map share one engine and one set of primitives, themed by the same tokens as the rest of the product.",
    audience: "People putting numbers on a dashboard",
    sections: [
      {
        title: "One engine",
        body: [
          "The six chart components share chart-utils and chart-primitives. A chart is themed by --chart-1 through --chart-5, animates on the compositor, and is readable by keyboard and screen reader.",
          "Donut is a variant of pie. Heat map is a matrix on a ramp mixed in oklch, with bands a reader can point at. A missing reading is a gap.",
        ],
      },
      {
        title: "Frame the plot",
        body: [
          "Chart container holds the title, description, actions, and legend, and keeps the card the same size while data is loading, empty, or in error.",
        ],
      },
      {
        title: "KPI tiles",
        body: [
          "Metric card is the number beside the plot. The trend is coloured by sentiment, and carries an arrow and a sign as well as a colour, so it still reads in greyscale.",
        ],
      },
    ],
    related: [
      { href: "/components/charts", label: "Charts" },
      { href: "/components/heat-map", label: "Heat map" },
      { href: "/components/metric-card", label: "Metric card" },
      { href: "/categories/charts", label: "Charts category" },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility that ships with the component",
    summary:
      "Focus rings, keyboard handling, and screen-reader names come from the component. Product code still has to label the control and keep the surrounding page honest.",
    audience: "Anyone shipping a screen",
    sections: [
      {
        title: "What the component already does",
        body: [
          "Interactive components carry a focus ring bound to --ring. Menus, tabs, and toggle groups move with arrow keys. Charts expose values to the keyboard and to assistive tech.",
          "A spinner inside a button that already says what it is doing stays decorative, so the accessible name is not announced twice.",
        ],
      },
      {
        title: "What the page still owes",
        body: [
          "Give every field a Label. Keep heading order intact. Do not rely on colour alone: metric card already pairs trend colour with an arrow and a sign, and product copy should do the same.",
          "Status colours have two jobs. --success-foreground and --warning-foreground are for the 10% wash an alert paints. --destructive-foreground is text on a solid destructive fill.",
        ],
      },
      {
        title: "Client boundaries",
        body: [
          "Anything with state is a client component. Import it from a client component, or let a server component render it with static props. TooltipProvider and Toaster belong once at the root.",
        ],
      },
    ],
    related: [
      { href: "/themes/slate", label: "Token inspector" },
      { href: "/components/alert", label: "Alert" },
      { href: "/getting-started", label: "Getting started" },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
