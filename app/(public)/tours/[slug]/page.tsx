import { eq } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Home,
  MapPin,
  MessageCircle,
  Plane,
  Star,
  Stamp,
  BookUser,
  UserRound,
  Users,
  UtensilsCrossed,
  AlertTriangle,
  Info,
  Backpack,
  Shield,
  Luggage,
} from "lucide-react";
import { db } from "@/db/client";
import { tours } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDateShortTR } from "@/lib/utils";

export default async function TourDetailPage(props: PageProps<"/tours/[slug]">) {
  const { slug } = await props.params;

  const tour = await db.query.tours.findFirst({ where: eq(tours.slug, slug) });
  if (!tour) notFound();

  const itinerary = tour.itinerary
    ? (JSON.parse(tour.itinerary) as { day: string; text: string }[])
    : [];
  const includedServices = tour.includedServices
    ? (JSON.parse(tour.includedServices) as string[])
    : [];
  const importantNotes = tour.importantNotes
    ? (JSON.parse(tour.importantNotes) as string[])
    : [];

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr_320px]">
          <div className="overflow-hidden rounded-3xl border border-ink-100">
            <div className="relative aspect-[4/3]">
              <Image src={tour.coverImage} alt={tour.title} fill className="object-cover" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 px-6 text-center text-white">
                <p className="font-serif-display text-xl font-bold">{tour.title.split(" ")[0]}</p>
                <p className="text-xs uppercase tracking-widest">Umre Programı</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 bg-primary-800 px-3 py-2 text-[10px] text-white">
              <span>Haremeyn Konforlu Oteller</span>
              <span>Uzman Rehberlik</span>
              <span>Konforlu Ulaşım</span>
              <span>7/24 Destek</span>
            </div>
          </div>

          <div>
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-800">
              <Star className="size-3.5" />
              {tour.badge ?? "Konforlu & Rehberli"}
            </span>
            <h1 className="mb-3 font-serif-display text-3xl font-bold text-ink-900 sm:text-4xl">
              {tour.durationDays} Günlük
              <br />
              Umre Programı
            </h1>
            <p className="mb-5 max-w-lg text-sm leading-relaxed text-ink-500">
              Mekke ve Medine&apos;de huzur dolu bir yolculuk. Deneyimli rehberler eşliğinde
              ibadetlerinizi huzurlu, konforlu ve güvenli gerçekleştirin.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Calendar, label: `${tour.durationDays} Gün` },
                { icon: Plane, label: tour.flightType },
                { icon: Users, label: tour.guideLanguage },
                { icon: Stamp, label: "Vize Dahil" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-ink-100 bg-white py-3 text-center"
                >
                  <item.icon className="size-5 text-primary-700" />
                  <span className="text-xs text-ink-700">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-ink-100 bg-white p-5">
            <p className="text-xs text-ink-500">Kişi Başı</p>
            <p className="mb-3 font-serif-display text-3xl font-bold text-ink-900">
              {formatCurrency(tour.price)} <span className="text-base">TL</span>
            </p>
            <p className="mb-4 flex items-center gap-1.5 text-xs text-ink-500">
              <Calendar className="size-3.5" />
              {tour.durationDays} Gün / {tour.durationNights} Gece
            </p>
            <div className="mb-4 flex items-center gap-1.5 rounded-lg bg-warning-100 px-3 py-2 text-xs font-medium text-warning-600">
              <AlertTriangle className="size-3.5" />
              Kontenjan Sınırlı
            </div>
            <Button asChild className="mb-3 w-full">
              <Link href={`/booking?tour=${tour.slug}`}>
                <Calendar className="size-4" />
                Rezervasyon Yap
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <a href="https://wa.me/905324445566" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                WhatsApp&apos;tan Sor
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="mb-4 flex items-center gap-2 font-serif-display text-xl font-bold text-ink-900">
              <Building2 className="size-5 text-primary-700" />
              Tur Detayları
            </h2>
            {tour.description && (
              <p className="mb-5 whitespace-pre-line text-sm leading-relaxed text-ink-500">
                {tour.description}
              </p>
            )}
            <dl className="space-y-3 text-sm">
              {[
                { icon: Home, label: "Mekke Konaklama", value: tour.meccaHotelName ?? "Kâbe'ye yakın oteller" },
                { icon: MapPin, label: "Medine Konaklama", value: tour.medinaHotelName ?? "Mescid-i Nebevi'ye yakın oteller" },
                { icon: Star, label: "Otel Standardı", value: tour.hotelStandard },
                { icon: Plane, label: "Transfer", value: "Havalimanı – Otel – Havalimanı" },
                { icon: UtensilsCrossed, label: "Yemek", value: "Sabah kahvaltısı ve akşam yemeği" },
                { icon: UserRound, label: "Rehberlik", value: `Deneyimli ${tour.guideLanguage}` },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3 border-b border-ink-50 pb-2">
                  <dt className="flex items-center gap-2 text-ink-500">
                    <row.icon className="size-4" />
                    {row.label}
                  </dt>
                  <dd className="text-right font-medium text-ink-900">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="mb-4 font-serif-display text-xl font-bold text-ink-900">Program Akışı</h2>
            <ol className="space-y-5 border-l border-dashed border-ink-200 pl-6">
              {(itinerary.length
                ? itinerary
                : [{ day: "1. Gün", text: "Detaylı program akışı yakında eklenecektir." }]
              ).map((item) => (
                <li key={item.day} className="relative">
                  <span className="absolute -left-[34px] flex size-6 items-center justify-center rounded-full bg-primary-700 text-[11px] font-bold text-white">
                    •
                  </span>
                  <p className="font-semibold text-ink-900">{item.day}</p>
                  <p className="text-sm text-ink-500">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="mb-4 flex items-center gap-2 font-serif-display text-lg font-bold text-ink-900">
              <CheckCircle2 className="size-5 text-success-600" />
              Dahil Olan Hizmetler
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-700">
              {(includedServices.length
                ? includedServices
                : ["Direkt uçuş (gidiş-dönüş)", "Vize ve seyahat sağlık sigortası", "Konaklama ve transfer"]
              ).map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-success-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="mb-4 flex items-center gap-2 font-serif-display text-lg font-bold text-ink-900">
              <AlertTriangle className="size-5 text-warning-600" />
              Önemli Bilgilendirme
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-700">
              {(importantNotes.length
                ? importantNotes
                : ["Pasaportunuzun dönüş tarihinden itibaren en az 6 ay geçerli olması gereklidir."]
              ).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warning-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl bg-primary-800 p-6 text-center sm:flex-row sm:text-left sm:p-8">
          <div>
            <p className="font-serif-display text-xl font-bold text-white">
              Yerinizi ayırtın, huzurlu bir yolculuğa çıkın.
            </p>
            <p className="text-sm text-primary-100">
              Sevdiklerinizle birlikte unutulmaz bir manevi deneyim sizi bekliyor.
            </p>
          </div>
          <Button asChild variant="accent" size="lg" className="shrink-0">
            <Link href={`/booking?tour=${tour.slug}`}>
              <Calendar className="size-4" />
              Rezervasyon Yap
            </Link>
          </Button>
        </div>

        <div className="mt-6 rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
          <h2 className="mb-5 font-serif-display text-xl font-bold text-ink-900">Önemli Bilgiler</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { icon: BookUser, title: "Pasaport", desc: "Pasaportunuzun dönüş tarihinden itibaren en az 6 ay geçerli olması gerekir." },
              { icon: Luggage, title: "Valiz Hakkı", desc: "Direkt uçuşlarda kişi başı 30 kg bagaj hakkı bulunmaktadır." },
              { icon: Shield, title: "Sağlık & Vize", desc: "Umre vizesi tarafımızca temin edilir. Gerekli aşı zorunluluğu yoktur." },
              { icon: Backpack, title: "Kafile Notları", desc: "Kafilemiz ortalama 35-40 kişidir. Program akışı rehberimiz tarafından yürütülür." },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-start gap-2">
                <item.icon className="size-6 text-primary-700" strokeWidth={1.5} />
                <p className="text-sm font-semibold text-ink-900">{item.title}</p>
                <p className="text-xs leading-relaxed text-ink-500">{item.desc}</p>
              </div>
            ))}
            <div className="col-span-2 flex flex-col items-start justify-center gap-2 rounded-2xl bg-cream-50 p-4 sm:col-span-1">
              <Info className="size-5 text-accent-500" />
              <p className="font-serif-display text-sm font-semibold text-ink-900">
                &ldquo;Oraya giren emniyette olur.&rdquo;
              </p>
              <p className="text-xs text-ink-500">Âl-i İmrân Suresi, 97. Ayet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const allTours = await db.query.tours.findMany({ columns: { slug: true } });
  return allTours.map((t) => ({ slug: t.slug }));
}
