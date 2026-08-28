import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { ContactForm } from "./contact-form";

const infoCards = [
  { icon: Phone, iconBg: "bg-primary-800", title: "Telefon", lines: ["0850 123 45 67", "7/24 Danışma Hattı"] },
  { icon: MessageCircle, iconBg: "bg-success-600", title: "WhatsApp", lines: ["0850 123 45 67", "7/24 Hızlı Destek"] },
  { icon: Mail, iconBg: "bg-accent-500", title: "E-posta", lines: ["info@huzuryolculuk.com", "En kısa sürede dönüş yapıyoruz"] },
  { icon: Clock, iconBg: "bg-primary-600", title: "Çalışma Saatleri", lines: ["Hafta İçi: 09:00 - 18:00", "Cumartesi: 09:00 - 15:00"] },
];

const branches = [
  { icon: MapPin, name: "İstanbul Merkez", address: "Bağdatpınar Mah. Atatürk Cad. No: 123 Ümraniye / İstanbul", phone: "0850 123 45 67" },
  { icon: MapPin, name: "Yurt Dışı Temsilciliği", address: "Mekke / Suudi Arabistan", phone: "+966 50 12 345" },
];

export default function ContactPage() {
  return (
    <div className="pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="mb-3 font-serif-display text-4xl font-bold text-ink-900 sm:text-5xl">
              Bizimle İletişime
              <br />
              Geçin
            </h1>
            <span className="mb-4 block h-1 w-16 rounded-full bg-accent-500" />
            <p className="max-w-md text-sm leading-relaxed text-ink-500">
              Umre ve hac yolculuğunuzla ilgili tüm sorularınız için uzman ekibimizle her
              zaman yanınızdayız.
            </p>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
            <Image src="/images/tours/medina-dome.svg" alt="Medine" fill className="object-cover" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 rounded-card border border-ink-100 bg-white p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {infoCards.map((card) => (
            <div key={card.title} className="flex items-start gap-3">
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-full text-white ${card.iconBg}`}>
                <card.icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold text-ink-900">{card.title}</p>
                {card.lines.map((line) => (
                  <p key={line} className="text-xs text-ink-500">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ContactForm />

          <div className="rounded-card border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="mb-4 flex items-center gap-2 font-serif-display text-xl font-bold text-ink-900">
              <MapPin className="size-5 text-primary-700" />
              Ofis Bilgilerimiz
            </h2>
            <p className="mb-4 text-sm text-ink-500">
              Bağdatpınar Mah. Atatürk Cad.
              <br />
              No: 123 Ümraniye / İstanbul
            </p>
            <div className="mb-4 flex aspect-[16/10] items-center justify-center rounded-2xl bg-ink-50 text-sm text-ink-300">
              Harita Görünümü
            </div>
            <button className="mb-6 flex items-center gap-2 text-sm font-semibold text-ink-900">
              Yol Tarifi Al
              <Navigation className="size-4" />
            </button>

            <h3 className="mb-3 font-semibold text-ink-900">Şubelerimiz</h3>
            <div className="space-y-4">
              {branches.map((branch) => (
                <div key={branch.name} className="flex items-start justify-between gap-3 border-t border-ink-100 pt-4">
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-800 text-white">
                      <branch.icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{branch.name}</p>
                      <p className="text-xs text-ink-500">{branch.address}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-ink-700">{branch.phone}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
