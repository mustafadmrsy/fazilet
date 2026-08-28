import { Badge, type BadgeProps } from "@/components/ui/badge";

const statusConfig: Record<string, { label: string; variant: BadgeProps["variant"] }> = {
  yayinda: { label: "Yayında", variant: "success" },
  taslak: { label: "Taslak", variant: "warning" },
  pasif: { label: "Pasif", variant: "danger" },
  planlandi: { label: "Planlandı", variant: "purple" },
  arsiv: { label: "Arşiv", variant: "default" },
  aktif: { label: "Aktif", variant: "success" },
  yeni: { label: "Yeni", variant: "success" },
  arandi: { label: "Arandı", variant: "warning" },
  gorusuluyor: { label: "Görüşülüyor", variant: "info" },
  teklif_gonderildi: { label: "Teklif Gönderildi", variant: "purple" },
  kesinlesti: { label: "Kesinleşti", variant: "success" },
  iptal_edildi: { label: "İptal Edildi", variant: "danger" },
  yanitlandi: { label: "Yanıtlandı", variant: "success" },
};

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] ?? { label: status, variant: "default" as const };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
