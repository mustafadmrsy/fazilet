import { Building2, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { db } from "@/db/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function AdminHotelsPage() {
  const hotels = await db.query.hotels.findMany({ orderBy: (h, { asc }) => asc(h.city) });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif-display text-xl font-bold text-ink-900">Oteller</h1>
          <p className="text-sm text-ink-500">Mekke ve Medine otellerini yönetin.</p>
        </div>
        <Button>
          <Plus className="size-4" />
          Yeni Otel Ekle
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hotels.map((hotel) => (
          <div key={hotel.id} className="rounded-card border border-ink-100 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <Badge variant={hotel.city === "Mekke" ? "primary" : "info"}>
                <Building2 className="size-3" />
                {hotel.city}
              </Badge>
              <span className="flex items-center gap-0.5 text-accent-500">
                {Array.from({ length: hotel.starRating }).map((_, i) => (
                  <Star key={i} className="size-3.5" fill="currentColor" />
                ))}
              </span>
            </div>
            <p className="mb-1 font-semibold text-ink-900">{hotel.name}</p>
            {hotel.distanceToHaram && (
              <p className="mb-2 text-xs text-ink-500">Harem&apos;e mesafe: {hotel.distanceToHaram}</p>
            )}
            {hotel.description && (
              <p className="mb-3 line-clamp-2 text-sm text-ink-500">{hotel.description}</p>
            )}
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-1.5 text-xs text-ink-700 hover:bg-ink-50">
                <Pencil className="size-3.5" />
                Düzenle
              </button>
              <button className="flex items-center gap-1.5 rounded-lg border border-danger-100 px-3 py-1.5 text-xs text-danger-600 hover:bg-danger-100">
                <Trash2 className="size-3.5" />
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
