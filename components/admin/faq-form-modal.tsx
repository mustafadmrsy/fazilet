"use client";

import { useActionState } from "react";
import { Bold, Eye, Italic, Link2, List, ListOrdered, Underline, Send, HelpCircle } from "lucide-react";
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
import { createFaqAction, type FaqActionResult } from "@/app/admin/faq/actions";

export function FaqFormModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [state, formAction, isPending] = useActionState<FaqActionResult | null, FormData>(createFaqAction, null);

  if (state?.success && open) {
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader className="flex-row items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
            <HelpCircle className="size-5" />
          </span>
          <div>
            <DialogTitle>Yeni Soru Ekle</DialogTitle>
            <DialogDescription>Sıkça sorulan sorular alanına yeni içerik ekleyin.</DialogDescription>
          </div>
        </DialogHeader>
        <form action={formAction}>
          <DialogBody className="space-y-4">
            <div>
              <Label htmlFor="question">Soru</Label>
              <Input id="question" name="question" placeholder="Sorunuzu buraya yazın..." required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Kategori</Label>
                <Select name="category">
                  <SelectTrigger>
                    <SelectValue placeholder="Kategori seçin..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Kayıt">Kayıt</SelectItem>
                    <SelectItem value="Evraklar">Evraklar</SelectItem>
                    <SelectItem value="Paket">Paket</SelectItem>
                    <SelectItem value="Konaklama">Konaklama</SelectItem>
                    <SelectItem value="Vize">Vize</SelectItem>
                    <SelectItem value="Ödeme">Ödeme</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="sortOrder">Sıra</Label>
                <Input id="sortOrder" name="sortOrder" type="number" defaultValue={1} min={1} />
              </div>
            </div>

            <div>
              <Label>Cevap</Label>
              <div className="rounded-xl border border-ink-100">
                <div className="flex items-center gap-1 border-b border-ink-100 p-2 text-ink-500">
                  {[Bold, Italic, Underline, List, ListOrdered, Link2].map((Icon, i) => (
                    <button key={i} type="button" className="rounded-lg p-1.5 hover:bg-ink-50 hover:text-ink-900">
                      <Icon className="size-4" />
                    </button>
                  ))}
                </div>
                <Textarea
                  id="answer"
                  name="answer"
                  maxLength={2000}
                  placeholder="Cevabınızı buraya yazın..."
                  className="min-h-[120px] rounded-none border-none focus:ring-0"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-ink-50 p-4">
              <div className="flex items-center gap-3">
                <Switch name="isPublished" defaultChecked />
                <div>
                  <p className="text-sm font-medium text-ink-900">Yayında</p>
                  <p className="text-xs text-ink-500">Bu soru yayında görünecek.</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-lg border border-ink-100 bg-white px-3 py-1.5 text-xs text-ink-500">
                <Eye className="size-3.5" />
                Canlı Önizleme
              </span>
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
              {isPending ? "Ekleniyor..." : "Soruyu Ekle"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
