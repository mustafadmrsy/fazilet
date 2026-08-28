import { LayoutTemplate, Pencil } from "lucide-react";

const sections = [
  { title: "Ana Sayfa Hero", desc: "Hero başlığı, alt metin ve slider görselleri" },
  { title: "Neden Fazilet Turizm", desc: "6 avantaj kartı içerik ve ikonları" },
  { title: "Hakkımızda Metni", desc: "Şirket tanıtım metni ve istatistikler" },
  { title: "Footer İçeriği", desc: "Footer link grupları ve iletişim bilgileri" },
];

export default function AdminSiteContentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif-display text-xl font-bold text-ink-900">Site İçeriği</h1>
        <p className="text-sm text-ink-500">Sitenin sabit bölümlerindeki metin ve içerikleri düzenleyin.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <div key={section.title} className="flex items-center justify-between rounded-card border border-ink-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                <LayoutTemplate className="size-5" />
              </span>
              <div>
                <p className="font-medium text-ink-900">{section.title}</p>
                <p className="text-xs text-ink-500">{section.desc}</p>
              </div>
            </div>
            <button className="rounded-lg border border-ink-100 p-2 text-ink-500 hover:bg-ink-50">
              <Pencil className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
