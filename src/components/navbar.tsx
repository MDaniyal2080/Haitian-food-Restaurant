"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "@/components/theme-toggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/menu", label: "Menu" },
    { href: "/specials", label: "Specials" },
    { href: "/reservations", label: "Reservations" },
    { href: "/locations", label: "Locations" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-blue to-brand-red ring-2 ring-gold/60 shadow-lg" />
            <span className="text-lg sm:text-xl font-semibold tracking-tight">
              Haitian Food <span className="text-gold">Restaurant</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <ThemeToggle />
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-gold text-black px-4 py-2 text-sm font-semibold shadow-sm hover:brightness-95 transition"
            >
              Order Online
            </Link>
          </nav>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-foreground/10"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium hover:bg-foreground/10"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-3 py-2">
                <ThemeToggle />
              </div>
              <Link
                href="/order"
                className="rounded-full bg-gold text-black px-4 py-2 text-sm font-semibold text-center"
                onClick={() => setOpen(false)}
              >
                Order Online
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
