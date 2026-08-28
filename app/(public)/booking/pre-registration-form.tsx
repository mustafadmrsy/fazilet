"use client";

import { useActionState } from "react";
import { ArrowRight, Calendar, Mail, Phone, User } from "lucide-react";
import { submitPreRegistration, type PreRegistrationActionResult } from "./actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function PreRegistrationForm({ tourId }: { tourId?: number }) {
  const [state, formAction, isPending] = useActionState<PreRegistrationActionResult | null, FormData>(
    submitPreRegistration,
    null,
  );

  return (
    <form action={formAction} className="rounded-card border border-ink-100 bg-white p-6 sm:p-8">
      <h2 className="mb-6 flex items-center gap-2 font-serif-display text-xl font-bold text-ink-900">
        Seçilen Tur Özeti
      </h2>

      {tourId && <input type="hidden" name="tourId" value={tourId} />}

      <div className="space-y-4">
        <div>
          <Label htmlFor="fullName">Ad Soyad</Label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-300" />
            <Input id="fullName" name="fullName" placeholder="Adınız ve soyadınız" required className="pl-10" />
          </div>
        </div>
        <div>
          <Label htmlFor="phone">Telefon</Label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-300" />
            <Input id="phone" name="phone" placeholder="05XX XXX XX XX" required className="pl-10" />
          </div>
        </div>
        <div>
          <Label htmlFor="email">E-posta</Label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-300" />
            <Input id="email" name="email" type="email" placeholder="ornek@mail.com" required className="pl-10" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">Şehir</Label>
            <Select name="city">
              <SelectTrigger>
                <SelectValue placeholder="Şehir seçiniz" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="istanbul">İstanbul</SelectItem>
                <SelectItem value="ankara">Ankara</SelectItem>
                <SelectItem value="izmir">İzmir</SelectItem>
                <SelectItem value="konya">Konya</SelectItem>
                <SelectItem value="bursa">Bursa</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="travelerCount">Yolcu Sayısı</Label>
            <Select name="travelerCount">
              <SelectTrigger>
                <SelectValue placeholder="Seçiniz" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n} Kişi
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="roomPreference">Oda Tercihi</Label>
            <Select name="roomPreference">
              <SelectTrigger>
                <SelectValue placeholder="Seçiniz" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2-kisilik">2 Kişilik Oda</SelectItem>
                <SelectItem value="3-kisilik">3 Kişilik Oda</SelectItem>
                <SelectItem value="4-kisilik">4 Kişilik Oda</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="contactPreference">İletişim Tercihi</Label>
            <Select name="contactPreference">
              <SelectTrigger>
                <SelectValue placeholder="Seçiniz" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="telefon">Telefon</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="eposta">E-posta</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="note">Not (İsteğe Bağlı)</Label>
          <Textarea id="note" name="note" maxLength={500} placeholder="Özel notunuz veya talebiniz varsa yazabilirsiniz..." />
        </div>

        {state && !state.success && <p className="text-sm text-danger-600">{state.error}</p>}

        <label className="flex items-start gap-2 text-xs text-ink-500">
          <input type="checkbox" name="consent" required className="mt-0.5" />
          <span>
            <a href="#" className="text-primary-700 underline">
              KVKK aydınlatma metnini
            </a>{" "}
            okudum, onaylıyorum.
          </span>
        </label>

        <Button type="submit" disabled={isPending} className="w-full">
          <Calendar className="size-4" />
          {isPending ? "Gönderiliyor..." : "Ön Kayıt Oluştur"}
          <ArrowRight className="size-4" />
        </Button>

        <div className="flex items-start gap-2 rounded-xl bg-ink-50 p-4 text-xs text-ink-700">
          <span>
            <span className="block font-semibold text-ink-900">
              En kısa sürede sizinle iletişime geçiyoruz.
            </span>
            Uzman danışmanımız, talebinizi aldıktan sonra size özel detayları paylaşmak için
            arayacaktır.
          </span>
        </div>
      </div>
    </form>
  );
}
