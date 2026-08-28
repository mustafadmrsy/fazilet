"use client";

import { useActionState, useRef, useState } from "react";
import { Bold, Italic, Image as ImageIcon, Link2, List, ListOrdered, Quote, Redo2, Strikethrough, Underline, UploadCloud } from "lucide-react";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createTourAction, type TourActionResult } from "@/app/admin/tours/actions";

function slugify(input: string) {
  const map: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
  return input
    .toLowerCase()
    .replace(/[çğıöşü]/g, (ch) => map[ch] ?? ch)
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function TourFormModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [state, formAction, isPending] = useActionState<TourActionResult | null, FormData>(createTourAction, null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const slugTouched = useRef(false);

  if (state?.success && open) {
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Yeni Tur Ekle</DialogTitle>
          <DialogDescription>Yeni tur bilgilerini oluşturun</DialogDescription>
        </DialogHeader>
        <form action={formAction}>
          <DialogBody className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <Label>Görsel Ekle</Label>
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-ink-200 bg-ink-50 text-center">
                <UploadCloud className="size-8 text-primary-600" />
                <p className="text-sm font-medium text-ink-700">Kapak görselini yükleyin</p>
                <p className="text-xs text-ink-400">PNG, JPG veya WEBP · Maks. 5MB</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Başlık</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Tur başlığını girin"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!slugTouched.current) setSlug(slugify(e.target.value));
                  }}
                  required
                />
              </div>
              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  name="slug"
                  placeholder="14-gunluk-umre-programi"
                  value={slug}
                  onChange={(e) => {
                    slugTouched.current = true;
                    setSlug(e.target.value);
                  }}
                  required
                />
                <p className="mt-1 text-xs text-ink-400">URL&apos;de kullanılacak kısa ve benzersiz metin.</p>
              </div>
            </div>

            <div className="sm:col-span-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="departureCity">Kalkış Şehri</Label>
                <Input id="departureCity" name="departureCity" defaultValue="İstanbul" required />
              </div>
              <div>
                <Label htmlFor="price">Fiyat (TL)</Label>
                <Input id="price" name="price" type="number" placeholder="49950" required />
              </div>
              <div>
                <Label htmlFor="startDate">Başlangıç Tarihi</Label>
                <Input id="startDate" name="startDate" type="date" required />
              </div>
              <div>
                <Label htmlFor="endDate">Bitiş Tarihi</Label>
                <Input id="endDate" name="endDate" type="date" required />
              </div>
              <div>
                <Label htmlFor="durationDays">Gün Sayısı</Label>
                <Input id="durationDays" name="durationDays" type="number" placeholder="14" required />
              </div>
              <div>
                <Label htmlFor="quota">Kontenjan</Label>
                <Input id="quota" name="quota" type="number" placeholder="60" required />
              </div>
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="metaTitle">Meta Başlık</Label>
              <Input id="metaTitle" name="metaTitle" placeholder="Meta başlığı girin" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="metaDescription">Meta Açıklama</Label>
              <Textarea id="metaDescription" name="metaDescription" maxLength={160} placeholder="Meta açıklamasını girin (maks. 160 karakter)" />
            </div>

            <div className="sm:col-span-2">
              <Label>Metin</Label>
              <div className="rounded-xl border border-ink-100">
                <div className="flex flex-wrap items-center gap-1 border-b border-ink-100 p-2 text-ink-500">
                  {[Bold, Italic, Underline, Strikethrough, List, ListOrdered, Quote, Link2, ImageIcon, Redo2].map(
                    (Icon, i) => (
                      <button
                        key={i}
                        type="button"
                        className="rounded-lg p-1.5 hover:bg-ink-50 hover:text-ink-900"
                      >
                        <Icon className="size-4" />
                      </button>
                    ),
                  )}
                </div>
                <Textarea
                  name="description"
                  placeholder="Tur hakkında detaylı açıklama yazın..."
                  className="min-h-[140px] rounded-none border-none focus:ring-0"
                />
              </div>
            </div>

            {state && !state.success && (
              <p className="sm:col-span-2 text-sm text-danger-600">{state.error}</p>
            )}
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              İptal
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Kaydediliyor..." : "Turu Kaydet"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
