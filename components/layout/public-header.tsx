"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, User, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { mainNavLinks } from "@/lib/nav-links";

export function PublicHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="relative bg-primary-500 pb-4">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-serif-display text-xl font-bold tracking-wide text-white sm:text-2xl"
          >
            FAZİLET TURİZM
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/booking"
              className="hidden rounded-full p-2 text-white transition-colors hover:bg-white/10 sm:flex"
              aria-label="Hesabım"
            >
              <User className="size-5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex rounded-full p-2 text-white transition-colors hover:bg-white/10 md:hidden"
              aria-label="Menüyü aç/kapat"
            >
              {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
        <svg
          className="absolute -bottom-px left-0 h-6 w-full text-primary-500 sm:h-9"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0,0 L0,16 C150,50 350,60 600,60 C850,60 1050,50 1200,16 L1200,0 Z" />
        </svg>
      </div>

      <nav className="hidden bg-cream-100 md:block">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
          {mainNavLinks.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-semibold text-ink-700 transition-colors hover:text-primary-700",
                  active && "text-ink-900 underline underline-offset-[10px] decoration-2 decoration-accent-500",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {mobileOpen && (
        <nav className="border-t border-ink-100 bg-cream-100 md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            {mainNavLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700",
                    active && "bg-primary-100 text-primary-800",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700"
            >
              <User className="size-4" />
              Hesabım
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
