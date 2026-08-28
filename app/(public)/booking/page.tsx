import { eq } from "drizzle-orm";
import Image from "next/image";
import { Bed, Calendar, Headphones, MapPin, Plane, ShieldCheck, Tag, Clock, Handshake } from "lucide-react";
import { db } from "@/db/client";
import { tours } from "@/db/schema";
import { formatCurrency, formatDateTR } from "@/lib/utils";
import { PreRegistrationForm } from "./pre-registration-form";

const trustFooter = [
  { icon: Headphones, title: "Uzman Danışman Desteği", desc: "Deneyimli ekibimiz her adımda yanınızda." },
  { icon: ShieldCheck, title: "Güvenli ve Şeffaf Süreç", desc: "Tüm bilgileriniz gizli tutulur, güvenle işlenir." },
  { icon: Handshake, title: "Size Özel Teklif", desc: "İhtiyaçlarınıza göre en uygun programı sunuyoruz." },
  { icon: Clock, title: "Hızlı Geri Dönüş", desc: "Talebiniz en kısa sürede değerlendirilir." },
];

export default async function PreRegistrationPage(props: PageProps<"/booking">) {
  const searchParams = await props.searchParams;
  const tourSlug = typeof searchParams.tour === "string" ? searchParams.tour : undefined;

  const tour = tourSlug
    ? await db.query.tours.findFirst({ where: eq(tours.slug, tourSlug) })
    : await db.query.tours.findFirst({ where: eq(tours.isFeatured, true) });

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-10 text-center sm:px-6 lg:px-8">
        <h1 className="mb-2 font-serif-display text-4xl font-bold text-ink-900">
          Ön Kayıt / Rezervasyon
        </h1>
        <div className="mx-auto mb-4 flex w-fit items-center gap-3">
          <span className="h-px w-10 bg-ink-200" />
          <span className="text-accent-500">✦</span>
          <span className="h-px w-10 bg-ink-200" />
        </div>
        <p className="mx-auto max-w-xl text-sm text-ink-500">
          Umre yolculuğunuz için ön kayıt formunu doldurun, uzman ekibimiz en kısa sürede
          sizinle iletişime geçsin.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]">
          {tour && (
            <div className="rounded-card border border-ink-100 bg-white p-6">
              <h2 className="mb-4 font-semibold text-ink-900">Seçilen Tur Özeti</h2>
              <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl">
                <Image src={tour.coverImage} alt={tour.title} fill className="object-cover" />
              </div>
              <span className="mb-2 inline-block rounded-full bg-primary-100 px-3 py-1 text-[10px] font-semibold uppercase text-primary-800">
                {tour.badge ?? "Konforlu & Rehberli"}
              </span>
              <p className="mb-3 font-serif-display text-lg font-bold text-ink-900">{tour.title}</p>
              <div className="mb-4 space-y-2 text-sm text-ink-500">
                <p className="flex items-center gap-2">
                  <Calendar className="size-4" />
                  {tour.durationDays} Gün / {tour.durationNights} Gece
                </p>
                <p className="flex items-center gap-2">
                  <Plane className="size-4" />
                  {formatDateTR(tour.startDate)} – {formatDateTR(tour.endDate)}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  {tour.departureCity} Çıkışlı – {tour.flightType}
                </p>
              </div>

              <div className="space-y-3 border-t border-ink-100 pt-4">
                {tour.meccaHotelName && (
                  <div className="flex items-start gap-2.5">
                    <Bed className="mt-0.5 size-4 text-primary-700" />
                    <div>
                      <p className="text-sm font-medium text-ink-900">Mekke Oteli</p>
                      <p className="text-xs text-ink-500">
                        {tour.meccaHotelName}
                        <br />
                        {tour.meccaNights} Gece – {tour.meccaHotelDistance}
                      </p>
                    </div>
                  </div>
                )}
                {tour.medinaHotelName && (
                  <div className="flex items-start gap-2.5">
                    <Bed className="mt-0.5 size-4 text-primary-700" />
                    <div>
                      <p className="text-sm font-medium text-ink-900">Medine Oteli</p>
                      <p className="text-xs text-ink-500">
                        {tour.medinaHotelName}
                        <br />
                        {tour.medinaNights} Gece – {tour.medinaHotelDistance}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-ink-100 pt-4">
                <p className="mb-3 flex items-center gap-2 text-sm font-medium text-ink-900">
                  <Tag className="size-4" />
                  Fiyat Seçenekleri
                </p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-ink-500">
                      <th className="pb-2">Oda Tipi</th>
                      <th className="pb-2 text-right">Kişi Başı Fiyat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-50">
                    {[
                      { label: "2 Kişilik Oda", price: tour.price },
                      { label: "3 Kişilik Oda", price: Math.round(tour.price * 0.94) },
                      { label: "4 Kişilik Oda", price: Math.round(tour.price * 0.88) },
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className="py-2 text-ink-700">{row.label}</td>
                        <td className="py-2 text-right font-semibold text-ink-900">
                          {formatCurrency(row.price)} TL
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-500">
                  <ShieldCheck className="size-3.5" />
                  Fiyatlar kontenjan durumuna göre değişiklik gösterebilir.
                </p>
              </div>
            </div>
          )}

          <PreRegistrationForm tourId={tour?.id} />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6 rounded-card border border-ink-100 bg-white p-6 sm:grid-cols-4">
          {trustFooter.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <item.icon className="size-6 shrink-0 text-primary-700" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold text-ink-900">{item.title}</p>
                <p className="text-xs text-ink-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
