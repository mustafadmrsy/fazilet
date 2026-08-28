import { ShieldCheck, Award, Route, Users, PhoneCall, BadgeCheck } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Güvenli Belge Süreci", desc: "Tüm evrak işlemleriniz uzman ekip tarafından takip edilir." },
  { icon: Award, title: "Deneyimli Rehberlik", desc: "Yılların tecrübesiyle yanınızdayız." },
  { icon: Route, title: "Konforlu & Kolay Ulaşım", desc: "Direkt uçuş ve düzenli transferler." },
  { icon: Users, title: "Geniş Grup Desteği", desc: "Aile ve grup rezervasyonlarına özel destek." },
  { icon: PhoneCall, title: "7/24 Destek Hattı", desc: "Yolculuğunuz boyunca her zaman yanınızda." },
  { icon: BadgeCheck, title: "TÜRSAB Onaylı", desc: "Resmi belgeli, güvenilir organizasyon." },
];

export function WhyUsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 rounded-3xl border border-ink-100 bg-white p-6 sm:grid-cols-3 sm:p-8 lg:grid-cols-6">
        <div className="col-span-full flex items-center gap-3 border-b border-ink-100 pb-4 sm:col-span-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6 lg:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-accent-500">
            Neden
            <br />
            <span className="font-serif-display text-base font-bold text-ink-900">
              FAZİLET TURİZM
            </span>
          </span>
        </div>
        {items.map((item) => (
          <div key={item.title} className="flex flex-col items-start gap-2">
            <item.icon className="size-6 text-primary-700" strokeWidth={1.75} />
            <p className="text-sm font-semibold text-ink-900">{item.title}</p>
            <p className="text-xs leading-relaxed text-ink-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
