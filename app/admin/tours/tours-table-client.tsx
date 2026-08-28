"use client";

import Image from "next/image";
import { useState } from "react";
import { Copy, Eye, MoreVertical, Pencil, Plus, Upload } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/admin/status-badge";
import { TourFormModal } from "@/components/admin/tour-form-modal";
import { formatCurrency, formatDateShortTR } from "@/lib/utils";
import type { tours } from "@/db/schema";

type Tour = typeof tours.$inferSelect;

export function ToursTableClient({ tours }: { tours: Tour[] }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif-display text-xl font-bold text-ink-900">Tur Yönetimi</h1>
          <p className="text-sm text-ink-500">Aktif turlar, taslaklar ve tur içeriklerini yönetin.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="size-4" />
            Dışa Aktar
          </Button>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="size-4" />
            Yeni Tur Ekle
          </Button>
        </div>
      </div>

      <div className="rounded-card border border-ink-100 bg-white">
        {/* Desktop table */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox />
                </TableHead>
                <TableHead>Tur Bilgisi</TableHead>
                <TableHead>Tarih / Süre</TableHead>
                <TableHead>Fiyat</TableHead>
                <TableHead>Kontenjan</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead>İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tours.map((tour) => {
                const percent = Math.round((tour.quotaSold / tour.quota) * 100);
                return (
                  <TableRow key={tour.id}>
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                          <Image src={tour.coverImage} alt={tour.title} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-ink-900">{tour.title}</p>
                          <span className="inline-block rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-semibold text-primary-800">
                            {tour.type}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{formatDateShortTR(tour.startDate)} - {formatDateShortTR(tour.endDate)}</p>
                      <p className="text-xs text-ink-500">
                        {tour.durationDays} Gün · Kalkış: {tour.departureCity}
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">₺ {formatCurrency(tour.price)}</p>
                      <p className="text-xs text-ink-500">{tour.hotelStandard}</p>
                    </TableCell>
                    <TableCell className="min-w-[120px]">
                      <p className="text-xs text-ink-500">
                        {tour.quotaSold} / {tour.quota}
                      </p>
                      <div className="mt-1 h-1.5 w-24 rounded-full bg-ink-100">
                        <div
                          className="h-1.5 rounded-full bg-primary-600"
                          style={{ width: `${Math.min(percent, 100)}%` }}
                        />
                      </div>
                      <p className="text-xs text-ink-400">%{percent}</p>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={tour.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
                          <Pencil className="size-4" />
                        </button>
                        <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
                          <Copy className="size-4" />
                        </button>
                        <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
                          <Eye className="size-4" />
                        </button>
                        <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
                          <MoreVertical className="size-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Mobile card list */}
        <div className="divide-y divide-ink-100 md:hidden">
          {tours.map((tour) => {
            const percent = Math.round((tour.quotaSold / tour.quota) * 100);
            return (
              <div key={tour.id} className="flex gap-3 p-4">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                  <Image src={tour.coverImage} alt={tour.title} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-start justify-between gap-2">
                    <p className="font-medium text-ink-900">{tour.title}</p>
                    <StatusBadge status={tour.status} />
                  </div>
                  <p className="text-xs text-ink-500">
                    {formatDateShortTR(tour.startDate)} · {tour.durationDays} Gün · {tour.departureCity}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-sm font-semibold text-ink-900">₺ {formatCurrency(tour.price)}</p>
                    <p className="text-xs text-ink-500">
                      {tour.quotaSold}/{tour.quota} (%{percent})
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-ink-100 p-4">
          <p className="text-xs text-ink-500">0 tur seçildi</p>
          <div className="flex items-center gap-2">
            <button className="flex size-8 items-center justify-center rounded-full bg-primary-700 text-xs font-semibold text-white">
              1
            </button>
            <button className="flex size-8 items-center justify-center rounded-full text-xs text-ink-500 hover:bg-ink-50">
              2
            </button>
            <button className="flex size-8 items-center justify-center rounded-full text-xs text-ink-500 hover:bg-ink-50">
              3
            </button>
          </div>
        </div>
      </div>

      <TourFormModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
