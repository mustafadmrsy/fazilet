"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const durationOptions = [
  { label: "7 Gün", count: 4 },
  { label: "10 Gün", count: 8 },
  { label: "14 Gün", count: 6 },
  { label: "21 Gün", count: 3 },
];

const typeOptions = [
  { label: "Ekonomik", count: 4 },
  { label: "Standart", count: 8 },
  { label: "Konfor", count: 6 },
  { label: "Lüks", count: 2 },
  { label: "Özel Grup", count: 1 },
];

const collapsibleFilters = ["Kalkış Şehri", "Uçuş", "Harem'e Mesafe", "Otel Standardı"];

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-ink-100 pb-4">
      <p className="mb-3 flex items-center justify-between text-sm font-semibold text-ink-900">
        {title}
        <ChevronDown className="size-4 text-ink-500" />
      </p>
      {children}
    </div>
  );
}

function CollapsedFilter({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="flex w-full items-center justify-between border-b border-ink-100 py-3 text-sm font-semibold text-ink-900"
    >
      {title}
      <ChevronDown className={cn("size-4 text-ink-500 transition-transform", open && "rotate-180")} />
    </button>
  );
}

export function TourFilterSidebar() {
  return (
    <aside className="w-full space-y-4 rounded-card border border-ink-100 bg-white p-5 lg:w-72">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-ink-900">Filtrele</p>
        <button type="button" className="text-xs text-ink-500 underline">
          Temizle
        </button>
      </div>

      <FilterGroup title="Fiyat Aralığı (TL)">
        <div className="mb-2 h-1.5 rounded-full bg-ink-100">
          <div className="h-1.5 w-1/2 rounded-full bg-primary-600" />
        </div>
        <div className="mb-3 flex justify-between text-xs text-ink-500">
          <span>25.000 TL</span>
          <span>80.000 TL</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {["30 Bin Altı", "30-40 Bin", "40-60 Bin", "60 Bin Üzeri"].map((label) => (
            <button
              key={label}
              type="button"
              className="rounded-full border border-ink-100 px-3 py-1.5 text-xs text-ink-700 hover:border-primary-400"
            >
              {label}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Tur Süresi">
        <div className="space-y-2">
          {durationOptions.map((opt) => (
            <label key={opt.label} className="flex items-center justify-between text-sm text-ink-700">
              <span className="flex items-center gap-2">
                <Checkbox defaultChecked={opt.label === "10 Gün"} />
                {opt.label}
              </span>
              <span className="text-xs text-ink-500">({opt.count})</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Tur Tipi">
        <div className="space-y-2">
          {typeOptions.map((opt) => (
            <label key={opt.label} className="flex items-center justify-between text-sm text-ink-700">
              <span className="flex items-center gap-2">
                <Checkbox defaultChecked={opt.label === "Standart"} />
                {opt.label}
              </span>
              <span className="text-xs text-ink-500">({opt.count})</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      <div>
        {collapsibleFilters.map((title) => (
          <CollapsedFilter key={title} title={title} />
        ))}
      </div>

      <Button variant="outline" className="w-full">
        Tüm Filtreleri Temizle
      </Button>
    </aside>
  );
}
