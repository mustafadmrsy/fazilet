"use client";

import { useActionState, useRef, useState } from "react";
import { Bold, Heading1, Heading2, Heading3, Italic, Link2, List, UploadCloud, ImageIcon } from "lucide-react";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createPostAction, type PostActionResult } from "@/app/admin/guide/actions";
import type { postCategories } from "@/db/schema";

function slugify(input: string) {
  const map: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
  return input
    .toLowerCase()
    .replace(/[çğıöşü]/g, (ch) => map[ch] ?? ch)
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function PostFormModal({
  open,
  onOpenChange,
  categories,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  categories: (typeof postCategories.$inferSelect)[];
}) {
  const [state, formAction, isPending] = useActionState<PostActionResult | null, FormData>(createPostAction, null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const slugTouched = useRef(false);

  if (state?.success && open) {
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Yeni Yazı Ekle</DialogTitle>
        </DialogHeader>
        <form action={formAction}>
          <DialogBody className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label>Kapak Görseli</Label>
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-ink-200 bg-ink-50 text-center">
                <ImageIcon className="size-8 text-ink-300" />
                <p className="text-sm font-medium text-ink-700">Görsel Yükle</p>
                <p className="text-xs text-ink-400">PNG, JPG veya WEBP (Önerilen: 1200x675px)</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Başlık</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Yazı başlığını girin..."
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
                  placeholder="yazi-slug"
                  value={slug}
                  onChange={(e) => {
                    slugTouched.current = true;
                    setSlug(e.target.value);
                  }}
                  required
                />
                <p className="mt-1 text-xs text-ink-400">URL dostu kısa bağlantı (küçük harf ve tire kullanın)</p>
              </div>
              <div>
                <Label htmlFor="categoryId">Kategori</Label>
                <Select name="categoryId">
                  <SelectTrigger>
                    <SelectValue placeholder="Kategori seçin..." />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={String(cat.id)}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status">Durum</Label>
                <Select name="status" defaultValue="taslak">
                  <SelectTrigger>
                    <SelectValue placeholder="Taslak" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="taslak">Taslak</SelectItem>
                    <SelectItem value="yayinda">Yayında</SelectItem>
                    <SelectItem value="planlandi">Planlandı</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="metaTitle">Meta Başlık</Label>
              <Input id="metaTitle" name="metaTitle" placeholder="Meta başlık girin..." />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="metaDescription">Meta Açıklama</Label>
              <Textarea
                id="metaDescription"
                name="metaDescription"
                maxLength={160}
                placeholder="Meta açıklama girin... (önerilen 150-160 karakter)"
              />
            </div>

            <div className="sm:col-span-2">
              <Label>Yazı İçeriği</Label>
              <div className="rounded-xl border border-ink-100">
                <div className="flex flex-wrap items-center gap-1 border-b border-ink-100 p-2 text-ink-500">
                  {[Heading1, Heading2, Heading3, Bold, Italic, List, Link2].map((Icon, i) => (
                    <button key={i} type="button" className="rounded-lg p-1.5 hover:bg-ink-50 hover:text-ink-900">
                      <Icon className="size-4" />
                    </button>
                  ))}
                </div>
                <Textarea
                  name="content"
                  placeholder="Yazı içeriğinizi buraya yazın..."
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
            <Button type="button" variant="secondary">
              Taslak Kaydet
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Kaydediliyor..." : "Yayınla"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
