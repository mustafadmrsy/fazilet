"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const heroImages = ["/images/tours/hero-banner.svg", "/images/tours/medina-dome.svg", "/images/tours/kaaba-night.svg"];

const filters = [
  { label: "Tur Türü", placeholder: "Seçiniz", options: ["Umre", "Hac", "Özel Grup"] },
  { label: "Seyahat Dönemi", placeholder: "Seçiniz", options: ["Ramazan", "Yaz", "Kış", "Bayram"] },
  { label: "Tur Süresi", placeholder: "Seçiniz", options: ["7 Gün", "10 Gün", "14 Gün", "21 Gün"] },
  { label: "Çıkış Tarihi", placeholder: "Seçiniz", options: ["Mayıs 2026", "Haziran 2026", "Kasım 2026"] },
];

export function HeroSearch() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[3rem] sm:rounded-[4rem]">
        <div className="relative aspect-[16/9] sm:aspect-[21/9]">
          <Image src={heroImages[0]} alt="Kutsal Topraklara Güvenle Yolculuk" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>

        <div className="absolute inset-0 flex flex-col items-start justify-center px-8 text-left sm:px-14">
          <h1 className="font-serif-display text-2xl font-bold leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-5xl">
            Kutsal Topraklara
            <br />
            Güvenle Yolculuk
          </h1>
        </div>

        <button
          type="button"
          aria-label="Önceki"
          className="absolute left-4 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink-900/70 text-white shadow-md transition-colors hover:bg-ink-900 sm:size-10"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Sonraki"
          className="absolute right-4 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink-900/70 text-white shadow-md transition-colors hover:bg-ink-900 sm:size-10"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="relative z-10 mx-auto -mt-8 max-w-4xl rounded-3xl border border-ink-100 bg-white p-5 shadow-lg sm:-mt-10 sm:p-6">
        <p className="mb-4 font-serif-display text-lg font-semibold text-ink-900">
          Size Uygun Turu Bulun
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {filters.map((filter) => (
            <div key={filter.label}>
              <label className="mb-1 block text-xs font-medium text-ink-500">
                {filter.label}
              </label>
              <Select>
                <SelectTrigger className="h-10">
                  <SelectValue placeholder={filter.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {filter.options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
        <Button className="mt-4 w-full sm:hidden">
          <Search className="size-4" />
          Ara
        </Button>
        <Button
          size="icon"
          className="absolute -bottom-6 right-6 hidden size-12 sm:flex"
          aria-label="Ara"
        >
          <Search className="size-5" />
        </Button>
      </div>
    </section>
  );
}
