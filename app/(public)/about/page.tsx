import { eq } from "drizzle-orm";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Handshake,
  Phone,
  Smile,
  Sparkles,
  UserRound,
  Users,
  ShieldCheck,
  FileCheck,
} from "lucide-react";
import { db } from "@/db/client";
import { faqs } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const stats = [
  { icon: Users, value: "48.000+", label: "ağırlanan misafir" },
  { icon: Briefcase, value: "320+", label: "tamamlanan tur" },
  { icon: Smile, value: "%98", label: "misafir memnuniyeti" },
  { icon: UserRound, value: "24", label: "kişilik uzman ekip" },
];

const certificates = ["A Grubu Seyahat Acentası Belgesi", "İzmir Ticaret Odası Onur Belgesi", "Marka Tescil Belgesi"];

const trustPoints = [
  { icon: ShieldCheck, title: "Resmi Belgeli Hizmet", desc: "Tüm yetki ve belgelerimiz resmi kurumlarca onaylıdır." },
  { icon: FileCheck, title: "Şeffaf Süreç", desc: "Süreçlerimiz açık, net ve her aşamada bilgilendiricidir." },
  { icon: Handshake, title: "Güvenilir Organizasyon", desc: "Deneyimimiz ve referanslarımızla güvenle yanınızdayız." },
  { icon: Award, title: "Uzman Destek", desc: "Alanında uzman ekibimizle her zaman hizmetinizdeyiz." },
];

export default async function AboutPage() {
  const faqList = await db.query.faqs.findMany({
    where: eq(faqs.isPublished, true),
    orderBy: faqs.sortOrder,
    limit: 8,
  });
  const mid = Math.ceil(faqList.length / 2);
  const columns = [faqList.slice(0, mid), faqList.slice(mid)];

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-500">
              <span className="h-px w-6 bg-accent-500" />
              2004&apos;TEN BU YANA
            </p>
            <h1 className="mb-1 font-serif-display text-4xl font-bold text-ink-900 sm:text-5xl">
              Hakkımızda
            </h1>
            <p className="mb-5 text-lg font-medium text-ink-700">
              Kutsal topraklara açılan güvenilir kapınız
            </p>
            <p className="mb-4 text-sm leading-relaxed text-ink-500">
              Fazilet Turizm, 2004 yılından bu yana yalnızca umre ve hac organizasyonuna
              odaklanan A grubu seyahat acentesidir. Amacımız; misafirlerimizin ibadete
              odaklandığı, geri kalan her detayı bizim tarafımızdan düşünüldüğü bir yolculuk
              sunmaktır.
            </p>
            <p className="mb-6 text-sm leading-relaxed text-ink-500">
              Kayıttan vizeye, uçuştan konaklamaya kadar tüm süreci kendi ekibimizle
              yürütürüz; her kafileye deneyimli din görevlisi ve rehber eşlik eder.
              Misafirlerimizin %98&apos;i bize önceki misafirlerimizin tavsiyesiyle
              ulaşıyor en büyük gurur kaynağımız budur.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/tours">
                  Turları İnceleyin
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="accent">
                <Link href="/contact">
                  <Phone className="size-4" />
                  Bize Ulaşın
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-primary-500" />
            <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-ink-100 bg-cream-50 p-4 shadow-lg sm:left-10">
              <Sparkles className="size-8 text-accent-500" />
              <div>
                <p className="font-serif-display text-lg font-bold text-ink-900">22 YIL</p>
                <p className="text-[11px] leading-tight text-ink-500">
                  Kesintisiz Umre
                  <br />
                  Organizasyonu
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-ink-100 bg-white p-6 sm:grid-cols-4 sm:p-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <stat.icon className="size-7 text-primary-700" strokeWidth={1.5} />
              <div>
                <p className="font-serif-display text-xl font-bold text-ink-900">{stat.value}</p>
                <p className="text-xs text-ink-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-8 font-serif-display text-2xl font-bold text-ink-900">
          TÜRSAB NO : 4593
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {certificates.map((cert) => (
            <div key={cert}>
              <div className="mb-3 aspect-[3/4] rounded-2xl border border-ink-100" />
              <p className="font-semibold text-ink-900">{cert}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-ink-100 bg-white p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <div key={point.title} className="flex flex-col items-start gap-2">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary-600 text-white">
                <point.icon className="size-5" />
              </span>
              <p className="font-semibold text-ink-900">{point.title}</p>
              <p className="text-xs leading-relaxed text-ink-500">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center font-serif-display text-2xl font-bold text-ink-900">
          Sıkça Sorulan Sorular
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {columns.map((col, i) => (
            <Accordion key={i} type="single" collapsible className="flex flex-col gap-3">
              {col.map((faq) => (
                <AccordionItem key={faq.id} value={String(faq.id)}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
}
