"use client";

import { Menu, Search } from "lucide-react";
import { useState } from "react";
import { AdminSidebar } from "./admin-sidebar";

export function AdminTopbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-primary-500">
      <div className="flex h-20 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-white lg:hidden"
          aria-label="Menüyü aç"
        >
          <Menu className="size-6" />
        </button>
        <div className="relative w-full max-w-xl">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-300" />
          <input
            type="text"
            placeholder="Arama Yapın"
            className="h-11 w-full rounded-full border-none bg-white pl-11 pr-4 text-sm text-ink-900 placeholder:text-ink-300 outline-none focus:ring-2 focus:ring-white/40"
          />
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 h-full">
            <AdminSidebar />
          </div>
        </div>
      )}
    </header>
  );
}
