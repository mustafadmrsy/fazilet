const steps = [
  { number: 1, title: "Tur Seçin", desc: "Size uygun umre programını inceleyin." },
  { number: 2, title: "Ön Kayıt Oluşturun", desc: "Formu doldurarak talebinizi iletin." },
  { number: 3, title: "Uzmanla Görüşün", desc: "Danışmanımız sizi arayarak bilgilendirir." },
  { number: 4, title: "Yolculuğa Hazırlanın", desc: "Evraklarınızı tamamlayıp yola çıkın." },
];

export function HowItStartsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
        <h2 className="mb-1 font-serif-display text-xl font-bold text-ink-900 sm:text-2xl">
          Yolculuğunuz Nasıl Başlar?
        </h2>
        <p className="mb-6 text-sm text-ink-500">
          Umre yolculuğuna başlarken izlemeniz gereken adımlar sizi güvenle hedefinize taşır.
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-ink-100 bg-cream-50 p-5 pt-8"
            >
              <span className="absolute -top-4 left-5 flex size-8 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white shadow">
                {step.number}
              </span>
              <p className="mb-1 text-sm font-semibold text-ink-900">{step.title}</p>
              <p className="text-xs leading-relaxed text-ink-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
