"use client";

import { useActionState, useState } from "react";
import { Info, Megaphone, Send, Tag, UploadCloud } from "lucide-react";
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
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createAnnouncementAction, type AnnouncementActionResult } from "@/app/admin/announcements/actions";

const typeOptions = [
  { value: "duyuru", label: "Duyuru", icon: Megaphone },
  { value: "kampanya", label: "Kampanya", icon: Tag },
  { value: "bilgilendirme", label: "Bilgilendirme", icon: Info },
];

export function AnnouncementFormModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [state, formAction, isPending] = useActionState<AnnouncementActionResult | null, FormData>(
    createAnnouncementAction,
    null,
  );
  const [type, setType] = useState("duyuru");

  if (state?.success && open) {
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Yeni Duyuru / Kampanya</DialogTitle>
          <DialogDescription>Sitede gösterilecek yeni duyuru veya kampanya oluşturun.</DialogDescription>
        </DialogHeader>
        <form action={formAction}>
          <DialogBody className="space-y-4">
            <div>
              <Label htmlFor="title">Başlık</Label>
              <Input id="title" name="title" placeholder="Duyuru veya kampanya başlığını girin" required />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="type">Duyuru Türü</Label>
                <Select name="type" value={type} onValueChange={setType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    {typeOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="startDate">Yayın Başlangıç Tarihi</Label>
                <Input id="startDate" name="startDate" type="date" />
              </div>
              <div>
                <Label htmlFor="endDate">Bitiş Tarihi (isteğe bağlı)</Label>
                <Input id="endDate" name="endDate" type="date" />
              </div>
            </div>

            <div>
              <Label htmlFor="shortDescription">Kısa Açıklama</Label>
              <Textarea
                id="shortDescription"
                name="shortDescription"
                maxLength={300}
                placeholder="Duyuru veya kampanyanızın kısa açıklamasını girin..."
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="buttonText">Buton Metni (isteğe bağlı)</Label>
                <Input id="buttonText" name="buttonText" placeholder="Örn. Detayları İncele" />
              </div>
              <div>
                <Label htmlFor="buttonLink">Buton Linki (isteğe bağlı)</Label>
                <Input id="buttonLink" name="buttonLink" placeholder="https://www.ornek.com" />
              </div>
            </div>

            <div>
              <Label>Kapak Görseli (isteğe bağlı)</Label>
              <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-ink-200 bg-ink-50 py-8 text-center">
                <UploadCloud className="size-6 text-ink-400" />
                <p className="text-sm text-ink-700">Görsel yüklemek için tıklayın</p>
                <p className="text-xs text-ink-400">PNG, JPG veya WEBP (Önerilen: 1200x628px)</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm text-ink-900">
                <Switch name="showOnHomepage" defaultChecked />
                Ana sayfada göster
              </label>
              <label className="flex items-center gap-2 text-sm text-ink-900">
                <Switch name="isActive" defaultChecked />
                Aktif
              </label>
            </div>

            {state && !state.success && <p className="text-sm text-danger-600">{state.error}</p>}
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              İptal
            </Button>
            <Button type="button" variant="secondary">
              Taslak Kaydet
            </Button>
            <Button type="submit" disabled={isPending}>
              <Send className="size-4" />
              {isPending ? "Yayınlanıyor..." : "Duyuruyu Yayınla"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
