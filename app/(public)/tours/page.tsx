import { desc, eq } from "drizzle-orm";
import { Headphones, MessageSquare, Phone, Users } from "lucide-react";
import { db } from "@/db/client";
import { tours, testimonials } from "@/db/schema";
import { TourCard } from "@/components/public/tour-card";
import { TourFilterSidebar } from "@/components/public/tour-filter-sidebar";
import { TestimonialCard } from "@/components/public/testimonial-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const filters = [
  { label: "Tur Türü", options: ["Umre", "Hac", "Özel Grup"] },
  { label: "Seyahat Dönemi", options: ["Ramazan", "Yaz", "Kış"] },
  { label: "Tur Süresi", options: ["7 Gün", "10 Gün", "14 Gün", "21 Gün"] },
  { label: "Çıkış Tarihi", options: ["Mayıs 2026", "Haziran 2026"] },
];

export default async function ToursPage() {
  const [tourList, testimonialList] = await Promise.all([
    db.query.tours.findMany({
      where: eq(tours.status, "yayinda"),
      orderBy: desc(tours.createdAt),
    }),
    db.query.testimonials.findMany({
      where: eq(testimonials.isPublished, true),
      limit: 3,
    }),
  ]);

  return (
    <div className="pb-16">
      <div className="relative overflow-hidden bg-primary-800 py-10">
        <h1 className="mx-auto max-w-7xl px-4 text-2xl font-bold tracking-wide text-white/90 sm:px-6 sm:text-4xl lg:px-8">
          FİLTRELEME SONUÇLARI
        </h1>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 -mt-8 rounded-3xl border border-ink-100 bg-white p-5 shadow-lg sm:-mt-10 sm:p-6">
          <p className="mb-4 font-serif-display text-lg font-semibold text-ink-900">
            Size Uygun Turu Bulun
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {filters.map((filter) => (
              <div key={filter.label}>
                <label className="mb-1 block text-xs font-medium text-ink-500">{filter.label}</label>
                <Select>
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Seçiniz" />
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
        </div>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row">
          <TourFilterSidebar />

          <div className="flex-1">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-500">
                <span className="font-semibold text-ink-900">{tourList.length} Umre Planı</span> Bulundu
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink-500">Sırala:</span>
                <Select defaultValue="onerilen">
                  <SelectTrigger className="h-9 w-40">
                    <SelectValue placeholder="Önerilen" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="onerilen">Önerilen</SelectItem>
                    <SelectItem value="fiyat-artan">Fiyat (Artan)</SelectItem>
                    <SelectItem value="fiyat-azalan">Fiyat (Azalan)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {tourList.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-ink-100 bg-white p-5 sm:flex-row">
          <p className="flex items-center gap-3 text-sm text-ink-700">
            <Headphones className="size-6 text-primary-700" />
            Size özel tur planlaması için uzman ekibimizle görüşebilirsiniz.
          </p>
          <div className="flex gap-3">
            <Button variant="outline">
              <MessageSquare className="size-4" />
              Danışmanla Görüş
            </Button>
            <Button>
              <Phone className="size-4" />
              0850 123 45 67
            </Button>
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
          <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-500">
            <Users className="size-4" />
            MÜŞTERİ YORUMLARI
          </p>
          <h2 className="mb-2 font-serif-display text-2xl font-bold text-ink-900">
            Müşterilerimiz Ne Diyor?
          </h2>
          <p className="mb-6 max-w-2xl text-sm text-ink-500">
            Kutsal topraklara yaptığımız yolculuklarda misafirlerimizin memnuniyeti bizim için her şeyden önemlidir.
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {testimonialList.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          <Button className="mx-auto mt-6 flex w-fit">Tüm Yorumları Gör</Button>
        </div>
      </div>
    </div>
  );
}
