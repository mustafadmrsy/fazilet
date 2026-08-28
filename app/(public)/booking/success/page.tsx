import { desc, eq } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";
import { Calendar, CheckCircle2, Copy, Headphones, Home, MapPin, MessageCircle } from "lucide-react";
import { db } from "@/db/client";
import { bookingRequests } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { formatDateTR } from "@/lib/utils";

export default async function PreRegistrationSuccessPage(props: PageProps<"/booking/success">) {
  const searchParams = await props.searchParams;
  const ref = typeof searchParams.ref === "string" ? searchParams.ref : undefined;

  const booking = ref
    ? await db.query.bookingRequests.findFirst({
        where: eq(bookingRequests.requestNo, ref),
        with: { tour: true },
      })
    : await db.query.bookingRequests.findFirst({
        orderBy: desc(bookingRequests.createdAt),
        with: { tour: true },
      });

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-card border border-ink-100 bg-white p-8 text-center sm:p-12">
        <span className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-primary-100">
          <CheckCircle2 className="size-10 text-primary-700" />
        </span>
        <h1 className="mb-3 font-serif-display text-3xl font-bold text-ink-900 sm:text-4xl">
          Ön Kaydınız Alındı!
        </h1>
        <p className="mb-6 text-sm text-ink-500">
          Ön kayıt talebiniz başarıyla alınmıştır.
          <br />
          Ekibimiz en kısa sürede sizinle iletişime geçecektir.
        </p>

        <div className="mx-auto mb-8 w-fit rounded-2xl border border-ink-100 bg-cream-50 px-8 py-4">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">
            Talep / Rezervasyon Numaranız
          </p>
          <p className="flex items-center justify-center gap-2 font-serif-display text-2xl font-bold text-ink-900">
            {booking?.requestNo ?? ref ?? "FZ-2026-0000"}
            <Copy className="size-4 text-ink-400" />
          </p>
        </div>

        {booking?.tour && (
          <div className="mb-8 text-left">
            <p className="mb-3 flex items-center gap-2 font-semibold text-ink-900">
              <Calendar className="size-4" />
              Talep Ettiğiniz Tur
            </p>
            <div className="flex flex-col gap-4 rounded-2xl border border-ink-100 p-4 sm:flex-row">
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl sm:w-40">
                <Image src={booking.tour.coverImage} alt={booking.tour.title} fill className="object-cover" />
              </div>
              <div>
                <span className="mb-1 inline-block rounded-full bg-primary-100 px-2.5 py-0.5 text-[10px] font-semibold text-primary-800">
                  {booking.tour.durationDays} GÜNLÜK
                </span>
                <p className="mb-2 font-serif-display text-lg font-bold text-ink-900">
                  {booking.tour.title}
                </p>
                <p className="mb-1 flex items-center gap-1.5 text-xs text-ink-500">
                  <Calendar className="size-3.5" />
                  {formatDateTR(booking.tour.startDate)} – {formatDateTR(booking.tour.endDate)}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-ink-500">
                  <MapPin className="size-3.5" />
                  {booking.tour.departureCity} Çıkışlı · {booking.tour.flightType}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mb-8 flex items-start gap-3 rounded-2xl bg-ink-50 p-4 text-left text-sm">
          <Headphones className="mt-0.5 size-5 shrink-0 text-primary-700" />
          <div>
            <p className="font-semibold text-ink-900">
              Uzman danışmanımız sizinle en kısa sürede iletişime geçecektir.
            </p>
            <p className="text-xs text-ink-500">
              Rezervasyon detaylarınız ve ödeme bilgisi için sizinle WhatsApp veya telefon
              üzerinden görüşeceğiz.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild variant="primary">
            <a href="https://wa.me/905324445566" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" />
              WhatsApp&apos;tan İletişime Geç
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">
              <Home className="size-4" />
              Ana Sayfaya Dön
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
