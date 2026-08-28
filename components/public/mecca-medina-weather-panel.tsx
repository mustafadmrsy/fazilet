import { CloudSun, Sun, Clock, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const cities = [
  {
    name: "Mekke",
    subtitle: "Kâbe-i Muazzama",
    temp: 44,
    condition: "Parçalı Bulutlu",
    icon: CloudSun,
    nextPrayer: "Öğle",
    prayerTime: "12:35",
    date: "24 Mart 2026",
    day: "Salı",
  },
  {
    name: "Medine",
    subtitle: "Mescid-i Nebevi",
    temp: 43,
    condition: "Parçalı Bulutlu",
    icon: Sun,
    nextPrayer: "İkindi",
    prayerTime: "15:59",
    date: "24 Mart 2026",
    day: "Pazar",
  },
];

export function MeccaMedinaWeatherPanel() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-ink-100 bg-cream-50 p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-2">
          <span className="text-lg">🕋</span>
          <h2 className="font-serif-display text-lg font-bold text-ink-900 sm:text-xl">
            Mekke &amp; Medine Bilgi Paneli
          </h2>
        </div>
        <p className="mb-6 -mt-4 text-xs text-ink-500">
          Güncel hava durumu, namaz vakitleri ve tarih bilgisi
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {cities.map((city) => (
            <div key={city.name} className="rounded-2xl bg-white p-5">
              <p className="font-semibold text-ink-900">{city.name}</p>
              <p className="mb-3 text-xs text-ink-500">{city.subtitle}</p>
              <div className="mb-4 flex items-center gap-3">
                <city.icon className="size-9 text-accent-500" strokeWidth={1.5} />
                <div>
                  <p className="text-2xl font-bold text-ink-900">{city.temp}°C</p>
                  <p className="text-xs text-ink-500">{city.condition}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-t border-ink-100 pt-3 text-xs text-ink-500">
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" />
                  {city.nextPrayer}: {city.prayerTime}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  {city.date} {city.day}
                </span>
              </div>
            </div>
          ))}
        </div>

        <Button variant="primary" className="mt-6 w-full sm:w-auto">
          Detaylı Bilgi Panelini Gör
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </section>
  );
}
