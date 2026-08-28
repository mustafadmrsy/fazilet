"use client";

import { useActionState } from "react";
import { CheckCircle2, Send, ShieldCheck } from "lucide-react";
import { submitContactForm, type ContactActionResult } from "./actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState<ContactActionResult | null, FormData>(
    submitContactForm,
    null,
  );

  if (state?.success) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-ink-100 bg-white p-10 text-center">
        <CheckCircle2 className="size-12 text-success-600" />
        <p className="font-serif-display text-xl font-bold text-ink-900">Mesajınız Alındı</p>
        <p className="text-sm text-ink-500">
          En kısa sürede uzman ekibimiz sizinle iletişime geçecektir.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-card border border-ink-100 bg-white p-6 sm:p-8">
      <h2 className="mb-1 font-serif-display text-xl font-bold text-ink-900">Bize Mesaj Gönderin</h2>
      <p className="mb-6 text-sm text-ink-500">
        Formu doldurun, uzmanlarımız en kısa sürede size ulaşsın.
      </p>

      <div className="space-y-4">
        <div>
          <Label htmlFor="fullName">Ad Soyad</Label>
          <Input id="fullName" name="fullName" placeholder="Adınızı ve soyadınızı giriniz" required />
        </div>
        <div>
          <Label htmlFor="phone">Telefon</Label>
          <Input id="phone" name="phone" placeholder="05XX XXX XX XX" required />
        </div>
        <div>
          <Label htmlFor="email">E-posta</Label>
          <Input id="email" name="email" type="email" placeholder="E-posta adresinizi giriniz" />
        </div>
        <div>
          <Label htmlFor="subject">Konu</Label>
          <Select name="subject">
            <SelectTrigger>
              <SelectValue placeholder="Konu seçiniz" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="umre-programi">Umre Programı Hakkında</SelectItem>
              <SelectItem value="vize">Vize İşlemleri</SelectItem>
              <SelectItem value="rezervasyon">Rezervasyon</SelectItem>
              <SelectItem value="diger">Diğer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="message">Mesajınız</Label>
          <Textarea id="message" name="message" placeholder="Mesajınızı yazınız" required />
        </div>

        {state && !state.success && (
          <p className="text-sm text-danger-600">{state.error}</p>
        )}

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
          <Send className="size-4" />
          {isPending ? "Gönderiliyor..." : "Gönder"}
        </Button>

        <p className="flex items-center gap-1.5 text-xs text-ink-500">
          <ShieldCheck className="size-3.5" />
          Gönderdiğiniz bilgiler 256 bit SSL sertifikası ile korunmaktadır.
        </p>
      </div>
    </form>
  );
}
