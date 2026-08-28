import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDateShortTR } from "@/lib/utils";
import type { tours } from "@/db/schema";

type Tour = typeof tours.$inferSelect;

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <div className="group overflow-hidden rounded-card border border-ink-100 bg-white shadow-[0_2px_10px_rgba(42,46,36,0.05)] transition-shadow hover:shadow-md">
      <Link href={`/tours/${tour.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={tour.coverImage}
          alt={tour.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {tour.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-primary-800/90 px-3 py-1 text-xs font-semibold text-white">
            {tour.badge}
          </span>
        )}
      </Link>
      <div className="p-4">
        <Link href={`/tours/${tour.slug}`}>
          <h3 className="mb-2 line-clamp-1 font-semibold text-ink-900 hover:text-primary-700">
            {tour.title}
          </h3>
        </Link>
        <div className="mb-1 flex items-center gap-1.5 text-xs text-ink-500">
          <Calendar className="size-3.5" />
          {tour.durationDays} Gün / {tour.durationNights} Gece
        </div>
        <div className="mb-3 flex items-center gap-1.5 text-xs text-ink-500">
          <MapPin className="size-3.5" />
          {tour.departureCity} Çıkışlı
        </div>
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="text-[11px] text-ink-500">Kişi Başı</div>
            <div className="font-serif-display text-lg font-bold text-ink-900">
              {formatCurrency(tour.price)} TL
            </div>
          </div>
          <Button asChild size="sm" variant="accent">
            <a
              href="https://wa.me/905324445566"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-3.5" />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function TourCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-ink-100 bg-white">
      <div className="aspect-[4/3] animate-pulse bg-ink-100" />
      <div className="space-y-2 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-ink-100" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-ink-100" />
      </div>
    </div>
  );
}
