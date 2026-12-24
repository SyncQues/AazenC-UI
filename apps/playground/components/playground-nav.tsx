"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@aazenc/ui/button";
import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarLinks } from "@aazenc/ui/navbar";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@aazenc/ui/sheet";
import { ThemeSelector } from "@aazenc/ui/theme-selector";
import { cn } from "@aazenc/utils";
import { useTheme } from "@aazenc/themes";

const links = [
  { href: "/getting-started", label: "Getting started" },
  { href: "/components", label: "Components" },
  { href: "/themes", label: "Themes" },
  { href: "/categories", label: "Categories" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

function MenuIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export function PlaygroundNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, mode, setTheme, setMode, availableThemes } = useTheme();

  const navLinks = links.map((link) => {
    const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
    return (
      <NavbarLink key={link.href} asChild active={active}>
        <Link href={link.href}>{link.label}</Link>
      </NavbarLink>
    );
  });

  return (
    <Navbar variant="floating">
      <NavbarBrand asChild>
        <Link href="/">AazenC UI</Link>
      </NavbarBrand>
      <NavbarLinks className="hidden lg:flex">{navLinks}</NavbarLinks>
      <NavbarActions>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-9 rounded-full px-2.5 lg:hidden"
              aria-label="Open menu"
            >
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" title="Playground menu">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <SheetBody className="flex flex-col gap-1 pt-2">
              {links.map((link) => {
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <SheetClose key={link.href} asChild>
                    <Link
                      href={link.href}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        active
                          ? "bg-primary/15 font-medium text-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                );
              })}
            </SheetBody>
          </SheetContent>
        </Sheet>
        <ThemeSelector
          theme={theme}
          themes={availableThemes}
          mode={mode}
          className="h-9 max-w-[5.5rem] truncate rounded-full border-0 bg-transparent px-2.5 shadow-none hover:bg-accent/60 sm:max-w-none sm:px-3"
          onTheme={(id) => {
            const next = availableThemes.find((item) => item.id === id);
            if (next) setTheme(next.id);
          }}
          onMode={setMode}
        />
      </NavbarActions>
    </Navbar>
  );
}