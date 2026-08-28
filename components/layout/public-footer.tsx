import Link from "next/link";

const footerColumns = [
  {
    title: "İletişim",
    lines: ["0850 123 45 67", "info@faziletturizm.com.tr", "Bağdatpınar Mah. Atatürk Cad.", "No: 123 Ümraniye / İstanbul"],
  },
  {
    title: "Umre Turları",
    links: [
      { label: "Ramazan Umre Turları", href: "/tours" },
      { label: "Ekonomik Umre Turları", href: "/tours" },
      { label: "Konforlu Umre Turları", href: "/tours" },
      { label: "Özel Grup Turları", href: "/tours" },
    ],
  },
  {
    title: "Faydalı Linkler",
    links: [
      { label: "Umre Rehberi", href: "/guide" },
      { label: "Vize İşlemleri", href: "/guide" },
      { label: "SSS", href: "/about" },
      { label: "Hakkımızda", href: "/about" },
    ],
  },
  {
    title: "Yasal",
    links: [
      { label: "Kullanım Şartları", href: "/contact" },
      { label: "Gizlilik Politikası", href: "/contact" },
      { label: "KVKK Aydınlatma Metni", href: "/contact" },
      { label: "İletişim", href: "/contact" },
    ],
  },
];

export function PublicFooter() {
  return (
    <footer className="relative mt-16 bg-primary-800 pt-14 text-primary-100">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 text-sm font-semibold text-white">{col.title}</h4>
            {col.lines ? (
              <ul className="space-y-1.5 text-xs leading-relaxed text-primary-200">
                {col.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-1.5 text-xs">
                {col.links!.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-primary-200 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="relative mt-10 h-24 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-full w-full text-primary-900"
          fill="currentColor"
        >
          <path d="M0,80 L40,80 L40,40 L60,40 L60,80 L100,80 L100,20 L110,20 L110,10 L120,10 L120,20 L130,20 L130,80 L180,80 L180,55 L200,55 L200,30 L220,30 L220,55 L240,55 L240,80 L320,80 L320,45 L340,45 L340,25 L345,25 L345,15 L350,15 L350,25 L355,25 L355,45 L375,45 L375,80 L460,80 L460,35 L480,35 L480,80 L560,80 L560,50 L575,50 L575,20 L580,10 L585,20 L585,50 L600,50 L600,80 L680,80 L680,40 L700,40 L700,80 L760,80 L760,55 L775,55 L775,30 L780,20 L785,30 L785,55 L800,55 L800,80 L880,80 L880,45 L900,45 L900,25 L905,15 L910,25 L910,45 L925,45 L925,80 L1000,80 L1000,35 L1020,35 L1020,80 L1080,80 L1080,50 L1095,50 L1095,20 L1100,10 L1105,20 L1105,50 L1120,50 L1120,80 L1200,80 L1200,120 L0,120 Z" />
        </svg>
      </div>

      <div className="border-t border-white/10 bg-primary-900 py-4 text-center text-xs text-primary-200">
        © 2026 Fazilet Turizm. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
