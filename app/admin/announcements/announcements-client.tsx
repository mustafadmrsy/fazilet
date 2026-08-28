"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnnouncementFormModal } from "@/components/admin/announcement-form-modal";
import { formatDateShortTR } from "@/lib/utils";
import type { announcements } from "@/db/schema";

type Announcement = typeof announcements.$inferSelect;

const typeLabels: Record<string, string> = {
  duyuru: "Duyuru",
  kampanya: "Kampanya",
  bilgilendirme: "Bilgilendirme",
};

export function AnnouncementsClient({ announcements }: { announcements: Announcement[] }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="font-serif-display text-xl font-bold text-ink-900">Duyuru & Kampanyalar</h1>
          <p className="text-sm text-ink-500">Sitede gösterilecek duyuru ve kampanyaları yönetin.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="size-4" />
          Yeni Duyuru
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {announcements.map((a) => (
          <div key={a.id} className="rounded-card border border-ink-100 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <Badge variant={a.type === "kampanya" ? "accent" : "info"}>{typeLabels[a.type] ?? a.type}</Badge>
              <Badge variant={a.isActive ? "success" : "default"}>{a.isActive ? "Aktif" : "Pasif"}</Badge>
            </div>
            <p className="mb-1 font-semibold text-ink-900">{a.title}</p>
            {a.shortDescription && (
              <p className="mb-3 line-clamp-2 text-sm text-ink-500">{a.shortDescription}</p>
            )}
            {a.startDate && (
              <p className="mb-3 text-xs text-ink-400">
                {formatDateShortTR(a.startDate)} {a.endDate ? `– ${formatDateShortTR(a.endDate)}` : ""}
              </p>
            )}
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-1.5 text-xs text-ink-700 hover:bg-ink-50">
                <Pencil className="size-3.5" />
                Düzenle
              </button>
              <button className="flex items-center gap-1.5 rounded-lg border border-danger-100 px-3 py-1.5 text-xs text-danger-600 hover:bg-danger-100">
                <Trash2 className="size-3.5" />
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>

      <AnnouncementFormModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
