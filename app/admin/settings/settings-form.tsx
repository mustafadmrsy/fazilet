"use client";

import { useActionState } from "react";
import { Bell, Gauge, History, ImageIcon, Info, Save, Scale, Search, Settings, Share2, UploadCloud } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SettingsToggle } from "@/components/admin/settings-toggle";
import { updateSiteSettingsAction } from "./actions";

type SettingsMap = Record<string, string>;

export function SettingsForm({ settings }: { settings: SettingsMap }) {
  const [state, formAction, isPending] = useActionState(updateSiteSettingsAction, null);

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-4 flex items-center gap-2 font-semibold text-ink-900">
            <Settings className="size-4 text-primary-700" />
            Genel Site Ayarları
          </p>
          <div className="space-y-3">
            <div>
              <Label htmlFor="site_name">Site Adı</Label>
              <Input id="site_name" name="site_name" defaultValue={settings.site_name} />
            </div>
            <div>
              <Label htmlFor="support_email">Destek E-postası</Label>
              <Input id="support_email" name="support_email" defaultValue={settings.support_email} />
            </div>
            <div>
              <Label htmlFor="phone">Telefon</Label>
              <Input id="phone" name="phone" defaultValue={settings.phone} />
            </div>
            <div>
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input id="whatsapp" name="whatsapp" defaultValue={settings.whatsapp} />
            </div>
            <div>
              <Label htmlFor="office_address">Ofis Adresi</Label>
              <Textarea id="office_address" name="office_address" defaultValue={settings.office_address} className="min-h-[70px]" />
            </div>
          </div>
        </div>

        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-4 flex items-center gap-2 font-semibold text-ink-900">
            <ImageIcon className="size-4 text-primary-700" />
            Logo ve Marka
          </p>
          <div className="space-y-4">
            <div>
              <Label>Header Logo</Label>
              <div className="flex items-center justify-between rounded-xl border border-ink-100 bg-primary-500 px-4 py-3">
                <span className="font-serif-display text-sm font-bold text-white">FAZİLET TURİZM</span>
                <button type="button" className="flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-medium text-ink-900">
                  <UploadCloud className="size-3.5" />
                  Değiştir
                </button>
              </div>
              <p className="mt-1 text-xs text-ink-400">Önerilen boyut: 300x80px</p>
            </div>
            <div>
              <Label>Footer Logo</Label>
              <div className="flex items-center justify-between rounded-xl border border-ink-100 bg-primary-800 px-4 py-3">
                <span className="font-serif-display text-sm font-bold text-white">🕋 FAZİLET TURİZM</span>
                <button type="button" className="flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-medium text-ink-900">
                  <UploadCloud className="size-3.5" />
                  Değiştir
                </button>
              </div>
              <p className="mt-1 text-xs text-ink-400">Önerilen boyut: 300x80px</p>
            </div>
          </div>
        </div>

        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-4 flex items-center gap-2 font-semibold text-ink-900">
            <Share2 className="size-4 text-primary-700" />
            İletişim ve Sosyal Medya
          </p>
          <div className="space-y-3">
            <div>
              <Label htmlFor="instagram_url">Instagram</Label>
              <Input id="instagram_url" name="instagram_url" defaultValue={settings.instagram_url} />
            </div>
            <div>
              <Label htmlFor="facebook_url">Facebook</Label>
              <Input id="facebook_url" name="facebook_url" defaultValue={settings.facebook_url} />
            </div>
            <div>
              <Label htmlFor="youtube_url">YouTube</Label>
              <Input id="youtube_url" name="youtube_url" defaultValue={settings.youtube_url} />
            </div>
            <div>
              <Label htmlFor="whatsapp_link">WhatsApp Link</Label>
              <Input id="whatsapp_link" name="whatsapp_link" defaultValue={settings.whatsapp_link} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-4 flex items-center gap-2 font-semibold text-ink-900">
            <Gauge className="size-4 text-primary-700" />
            Ana Sayfa İçerikleri
          </p>
          <div className="space-y-3">
            {[
              { key: "show_featured_tours", label: "Öne çıkan turlar göster" },
              { key: "show_testimonials", label: "Müşteri yorumları göster" },
              { key: "show_info_hub", label: "Bilgi rehberi bölümü aktif" },
              { key: "show_weather_panel", label: "Mekke & Medine paneli aktif" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <span className="text-sm text-ink-900">{item.label}</span>
                <SettingsToggle name={item.key} defaultChecked={settings[item.key] !== "false"} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-4 flex items-center gap-2 font-semibold text-ink-900">
            <Bell className="size-4 text-primary-700" />
            Form ve Bildirim Ayarları
          </p>
          <div className="space-y-3">
            {[
              { key: "notify_new_request", label: "Yeni talepte e-posta bildirimi" },
              { key: "whatsapp_redirect", label: "WhatsApp yönlendirme aktif" },
              { key: "auto_message_after_registration", label: "Ön kayıt sonrası otomatik mesaj" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <span className="text-sm text-ink-900">{item.label}</span>
                <SettingsToggle name={item.key} defaultChecked={settings[item.key] !== "false"} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-4 flex items-center gap-2 font-semibold text-ink-900">
            <Search className="size-4 text-primary-700" />
            SEO & Meta
          </p>
          <div className="space-y-3">
            <div>
              <Label htmlFor="seo_title">Site Başlığı</Label>
              <Input id="seo_title" name="seo_title" defaultValue={settings.seo_title} />
            </div>
            <div>
              <Label htmlFor="seo_description">Meta Açıklama</Label>
              <Textarea id="seo_description" name="seo_description" defaultValue={settings.seo_description} className="min-h-[90px]" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-card border border-ink-100 bg-white p-5">
        <p className="mb-4 flex items-center gap-2 font-semibold text-ink-900">
          <Scale className="size-4 text-primary-700" />
          Yasal ve Alt Bilgi
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="footer_copyright">Footer Telif Hakkı Metni</Label>
            <Input id="footer_copyright" name="footer_copyright" defaultValue="© 2026 Fazilet Turizm. Tüm hakları saklıdır." />
          </div>
          <div>
            <Label htmlFor="kvkk_link">KVKK Linki</Label>
            <Input id="kvkk_link" name="kvkk_link" defaultValue="https://faziletturizm.com.tr/kvkk" />
          </div>
          <div>
            <Label htmlFor="contact_link">İletişim & Sözleşme Linki</Label>
            <Input id="contact_link" name="contact_link" defaultValue="https://faziletturizm.com.tr/contact" />
          </div>
          <div>
            <Label htmlFor="terms_link">Kullanım Şartları Linki</Label>
            <Input id="terms_link" name="terms_link" defaultValue="https://faziletturizm.com.tr/kullanim-sartlari" />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 rounded-card border border-ink-100 bg-cream-50 p-5 sm:flex-row">
        <p className="flex items-center gap-3 text-sm text-ink-700">
          <Info className="size-6 shrink-0 text-primary-700" />
          <span>
            <span className="block font-semibold text-ink-900">Değişiklikler Kaydedildiğinde Tüm Sitede Geçerli Olur</span>
            Yapacağınız değişiklikler kaydedildiğinde web sitenizin tüm sayfalarında anında güncellenecektir.
          </span>
        </p>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="outline">
            <History className="size-4" />
            Değişiklik Geçmişi
          </Button>
          <Button type="submit" disabled={isPending}>
            <Save className="size-4" />
            {isPending ? "Kaydediliyor..." : "Kaydet"}
          </Button>
        </div>
      </div>

      {state?.success && (
        <p className="text-sm text-success-600">Ayarlar başarıyla kaydedildi.</p>
      )}
    </form>
  );
}
