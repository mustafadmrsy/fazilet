import { CheckCircle2, EyeOff, Star, Trash2 } from "lucide-react";
import { db } from "@/db/client";
import { StatCard } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { formatDateShortTR } from "@/lib/utils";

export default async function AdminTestimonialsPage() {
  const testimonials = await db.query.testimonials.findMany({
    orderBy: (t, { desc }) => desc(t.createdAt),
  });

  const published = testimonials.filter((t) => t.isPublished).length;
  const avgRating = testimonials.length
    ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
    : "0.0";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif-display text-xl font-bold text-ink-900">Müşteri Yorumları</h1>
        <p className="text-sm text-ink-500">Sitede gösterilecek müşteri yorumlarını yönetin.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard icon={Star} label="Toplam Yorum" value={testimonials.length} />
        <StatCard icon={CheckCircle2} label="Yayında" value={published} iconBg="bg-success-100 text-success-600" />
        <StatCard icon={Star} label="Ortalama Puan" value={avgRating} iconBg="bg-accent-500/15 text-accent-600" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.id} className="rounded-card border border-ink-100 bg-white p-5">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex gap-0.5 text-accent-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5" fill={i < t.rating ? "currentColor" : "none"} />
                ))}
              </div>
              <Badge variant={t.isPublished ? "success" : "default"}>
                {t.isPublished ? "Yayında" : "Gizli"}
              </Badge>
            </div>
            <p className="mb-3 line-clamp-3 text-sm text-ink-700">{t.comment}</p>
            <div className="mb-3 text-xs text-ink-500">
              <p className="font-medium text-ink-900">{t.customerName}</p>
              {t.tourTitle && <p>{t.tourTitle}</p>}
              {t.tourDate && <p>{formatDateShortTR(t.tourDate)}</p>}
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-1.5 text-xs text-ink-700 hover:bg-ink-50">
                <EyeOff className="size-3.5" />
                {t.isPublished ? "Gizle" : "Yayınla"}
              </button>
              <button className="flex items-center gap-1.5 rounded-lg border border-danger-100 px-3 py-1.5 text-xs text-danger-600 hover:bg-danger-100">
                <Trash2 className="size-3.5" />
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
