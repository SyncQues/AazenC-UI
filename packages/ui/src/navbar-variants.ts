import { cva, type VariantProps } from "class-variance-authority";

/** SyncQues desktop chrome: transparent header, one solid pill around the links. */
export const navbarPillSurface =
  "inline-flex items-center rounded-full border border-border bg-card text-card-foreground shadow-sm";

export const navbarVariants = cva("z-[var(--z-sticky)]", {
  variants: {
    variant: {
      bar: "sticky top-0 border-b border-border bg-background",
      floating: "pointer-events-none fixed inset-x-0 top-0 bg-transparent",
    },
  },
  defaultVariants: { variant: "bar" },
});

export const navbarRowVariants = cva(
  "mx-auto flex h-14 w-full max-w-5xl items-center px-4 sm:px-6",
  {
    variants: {
      variant: {
        bar: "gap-3",
        /** Brand and actions stay full width; the link pill scrolls in the middle slot. */
        floating:
          "grid grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-1 items-center gap-x-2 sm:gap-x-3",
      },
    },
    defaultVariants: { variant: "bar" },
  },
);

/** @deprecated Use {@link navbarRowVariants} */
export const navbarRowClass = navbarRowVariants({ variant: "bar" });

export const navbarBrandVariants = cva(
  "shrink-0 text-sm font-semibold tracking-tight text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        bar: "",
        floating: `pointer-events-auto col-start-1 row-start-1 h-11 max-w-[min(100%,11rem)] shrink-0 justify-self-start truncate px-3 sm:max-w-none sm:px-3.5 ${navbarPillSurface}`,
      },
    },
    defaultVariants: { variant: "bar" },
  },
);

export const navbarLinksVariants = cva("relative flex min-w-0 items-center gap-1", {
  variants: {
    variant: {
      bar: "flex-1 overflow-x-auto",
      floating: `pointer-events-auto col-start-2 row-start-1 h-11 w-fit max-w-full min-w-0 justify-self-center overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${navbarPillSurface}`,
    },
  },
  defaultVariants: { variant: "bar" },
});

export const navbarIndicatorClass =
  "pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-primary/15 transition-[transform,width,height] duration-300 ease-out motion-reduce:transition-none";

export const navbarLinkClass =
  "relative z-10 shrink-0 rounded-full px-2.5 py-1.5 text-sm text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[active=true]:text-foreground sm:px-3 motion-reduce:transition-none";

export const navbarActionsVariants = cva("flex shrink-0 items-center gap-2", {
  variants: {
    variant: {
      bar: "",
      floating: `pointer-events-auto col-start-3 row-start-1 flex h-11 min-w-0 shrink-0 items-center justify-self-end gap-1 px-1 ${navbarPillSurface}`,
    },
  },
  defaultVariants: { variant: "bar" },
});

export type NavbarVariant = NonNullable<VariantProps<typeof navbarVariants>["variant"]>;
