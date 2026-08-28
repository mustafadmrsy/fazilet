import Image from "next/image";
import { AlertTriangle, Briefcase, Calendar, FileText, Folder, Globe, Plus, Tag, Archive } from "lucide-react";
import { db } from "@/db/client";
import { StatCard } from "@/components/admin/stat-card";
import { ToursTableClient } from "./tours-table-client";
import { formatDateShortTR } from "@/lib/utils";

export default async function AdminToursPage() {
  const allTours = await db.query.tours.findMany({ orderBy: (t, { desc }) => desc(t.createdAt) });

  const published = allTours.filter((t) => t.status === "yayinda").length;
  const draft = allTours.filter((t) => t.status === "taslak").length;
  const lowQuota = allTours.filter((t) => t.quota - t.quotaSold <= t.quota * 0.25).length;

  const thisMonthCount = allTours.filter((t) => {
    const created = new Date(t.createdAt);
    const now = new Date();
    return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
  }).length;

  const quotaAlerts = [...allTours]
    .filter((t) => t.quota - t.quotaSold <= t.quota * 0.3)
    .sort((a, b) => a.quota - a.quotaSold - (b.quota - b.quotaSold))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon={Briefcase} label="Toplam Tur" value={allTours.length} />
        <StatCard icon={Globe} label="Yayında" value={published} trend={`%${Math.round((published / allTours.length) * 100)}`} />
        <StatCard icon={FileText} label="Taslak" value={draft} iconBg="bg-warning-100 text-warning-600" />
        <StatCard icon={AlertTriangle} label="Kontenjanı Az" value={lowQuota} iconBg="bg-danger-100 text-danger-600" />
        <StatCard icon={Calendar} label="Bu Ay Eklenen" value={thisMonthCount} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <ToursTableClient tours={allTours} />

        <div className="space-y-6">
          <div className="rounded-card border border-ink-100 bg-white p-5">
            <p className="mb-3 font-semibold text-ink-900">Hızlı İşlemler</p>
            <div className="space-y-2">
              {[
                { icon: Plus, title: "Yeni Tur Ekle", desc: "Yeni tur oluşturun", bg: "bg-primary-100 text-primary-700" },
                { icon: Tag, title: "Toplu Fiyat Güncelle", desc: "Fiyatları toplu güncelleyin", bg: "bg-accent-500/15 text-accent-600" },
                { icon: Folder, title: "Kategori Yönet", desc: "Kategori ve türleri yönetin", bg: "bg-success-100 text-success-600" },
                { icon: Archive, title: "Arşivlenen Turlar", desc: "Arşivlenen turları görüntüleyin", bg: "bg-info-100 text-info-600" },
              ].map((item) => (
                <button
                  key={item.title}
                  className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-ink-50"
                >
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${item.bg}`}>
                    <item.icon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink-900">{item.title}</span>
                    <span className="block text-xs text-ink-500">{item.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-ink-100 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-semibold text-ink-900">Kontenjan Uyarıları</p>
              <span className="text-xs font-medium text-primary-700">Tümünü Gör</span>
            </div>
            <div className="space-y-3">
              {quotaAlerts.map((tour) => {
                const remaining = tour.quota - tour.quotaSold;
                const percent = Math.round((remaining / tour.quota) * 100);
                return (
                  <div key={tour.id} className="flex items-center gap-3">
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-lg">
                      <Image src={tour.coverImage} alt={tour.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="line-clamp-1 text-sm font-medium text-ink-900">{tour.title}</p>
                      <p className="text-xs text-ink-500">
                        {remaining} / {tour.quota} kontenjan kaldı
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-danger-600">%{percent}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
