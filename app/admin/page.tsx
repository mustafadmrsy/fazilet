import { count, desc, eq } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Eye,
  MessageSquareText,
  Star,
  Users,
  ArrowRight,
  Bell,
  CalendarClock,
  FileText,
  HelpCircle,
  PlusCircle,
  Settings,
} from "lucide-react";
import { db } from "@/db/client";
import { bookingRequests, posts, tours } from "@/db/schema";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/admin/status-badge";
import { DonutChart } from "@/components/admin/donut-chart";
import { TrendLineChart } from "@/components/admin/trend-line-chart";
import { Button } from "@/components/ui/button";
import { formatDateShortTR } from "@/lib/utils";

const statusColors: Record<string, string> = {
  yeni: "#6f8156",
  arandi: "#d97f56",
  gorusuluyor: "#3e6aa8",
  teklif_gonderildi: "#7b52a8",
  kesinlesti: "#4a7a3c",
  iptal_edildi: "#b8433c",
};

const statusLabels: Record<string, string> = {
  yeni: "Yeni",
  arandi: "Arandı",
  gorusuluyor: "Görüşülüyor",
  teklif_gonderildi: "Teklif Gönderildi",
  kesinlesti: "Kesinleşti",
  iptal_edildi: "İptal Edildi",
};

const trendData = [
  { label: "Ocak", value: 22 },
  { label: "Şubat", value: 28 },
  { label: "Mart", value: 26 },
  { label: "Nisan", value: 34 },
  { label: "Mayıs", value: 86 },
  { label: "Haziran", value: 64 },
];

export default async function AdminDashboardPage() {
  const [allTours, allBookings, allPosts, recentBookings, recentPosts, lowQuotaTours] = await Promise.all([
    db.query.tours.findMany(),
    db.query.bookingRequests.findMany(),
    db.query.posts.findMany(),
    db.query.bookingRequests.findMany({
      orderBy: desc(bookingRequests.createdAt),
      limit: 5,
      with: { tour: true },
    }),
    db.query.posts.findMany({
      orderBy: desc(posts.publishedAt),
      limit: 5,
    }),
    db.query.tours.findMany({
      orderBy: tours.quotaSold,
      limit: 4,
    }),
  ]);

  const activeTours = allTours.filter((t) => t.status === "yayinda").length;
  const upcomingTours = allTours.filter((t) => new Date(t.startDate) > new Date()).length;

  const statusCounts = allBookings.reduce<Record<string, number>>((acc, b) => {
    acc[b.status] = (acc[b.status] ?? 0) + 1;
    return acc;
  }, {});

  const donutData = Object.entries(statusCounts).map(([status, value]) => ({
    label: statusLabels[status] ?? status,
    value,
    color: statusColors[status] ?? "#6b7060",
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard icon={Briefcase} label="Aktif Tur Sayısı" value={activeTours} trend="+4 bu ay" />
        <StatCard icon={Calendar} label="Yaklaşan Turlar" value={upcomingTours} iconBg="bg-accent-500/15 text-accent-600" />
        <StatCard icon={Users} label="Toplam Ön Kayıt" value={allBookings.length} trend="+28 bu hafta" />
        <StatCard icon={MessageSquareText} label="Yeni Talepler" value={statusCounts.yeni ?? 0} iconBg="bg-accent-500/15 text-accent-600" trend="+7 bugün" />
        <StatCard icon={Eye} label="Site Ziyaretleri" value="12.540" />
        <StatCard icon={Star} label="Müşteri Yorumları" value="96" trend="+5 bu ay" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-4 font-semibold text-ink-900">Ön Kayıt & Rezervasyon Özeti</p>
          <DonutChart data={donutData} total={allBookings.length} />
          <ul className="mt-4 space-y-1.5 text-xs">
            {donutData.map((d) => (
              <li key={d.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-ink-700">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  {d.label}
                </span>
                <span className="font-medium text-ink-900">{d.value}</span>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-4 w-full">
            <Link href="/admin/bookings">
              Tüm Ön Kayıtları Gör
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="rounded-card border border-ink-100 bg-white p-5 lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold text-ink-900">Aylık Ön Kayıt Grafiği</p>
            <span className="rounded-full border border-ink-100 px-3 py-1 text-xs text-ink-500">Son 6 Ay</span>
          </div>
          <TrendLineChart data={trendData} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-ink-100 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold text-ink-900">Son Ön Kayıtlar</p>
            <Link href="/admin/bookings" className="text-xs font-medium text-primary-700">
              Tümünü Gör
            </Link>
          </div>
          <div className="space-y-3">
            {recentBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-800">
                    {b.fullName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink-900">{b.fullName}</p>
                    <p className="text-xs text-ink-500">{b.phone}</p>
                  </div>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-card border border-ink-100 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold text-ink-900">Son Blog Yazıları</p>
            <Link href="/admin/guide" className="text-xs font-medium text-primary-700">
              Tümünü Gör
            </Link>
          </div>
          <div className="space-y-3">
            {recentPosts.map((post) => (
              <div key={post.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="relative size-9 shrink-0 overflow-hidden rounded-lg">
                    <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="line-clamp-1 text-sm font-medium text-ink-900">{post.title}</p>
                    {post.publishedAt && (
                      <p className="text-xs text-ink-500">{formatDateShortTR(post.publishedAt)}</p>
                    )}
                  </div>
                </div>
                <StatusBadge status={post.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-3 font-semibold text-ink-900">Hızlı İşlemler</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: PlusCircle, label: "Yeni Tur Ekle", href: "/admin/tours", bg: "bg-primary-50 text-primary-700" },
              { icon: FileText, label: "Blog Yazısı Ekle", href: "/admin/guide", bg: "bg-accent-500/10 text-accent-600" },
              { icon: CalendarClock, label: "Ön Kayıtları Gör", href: "/admin/bookings", bg: "bg-info-100 text-info-600" },
              { icon: Bell, label: "Yeni Duyuru", href: "/admin/announcements", bg: "bg-warning-100 text-warning-600" },
              { icon: HelpCircle, label: "SSS Ekle", href: "/admin/faq", bg: "bg-success-100 text-success-600" },
              { icon: Settings, label: "Site Ayarları", href: "/admin/settings", bg: "bg-ink-100 text-ink-700" },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex flex-col items-start gap-2 rounded-xl border border-ink-100 p-3 text-left transition-colors hover:border-primary-300"
              >
                <span className={`flex size-8 items-center justify-center rounded-full ${action.bg}`}>
                  <action.icon className="size-4" />
                </span>
                <span className="text-[11px] font-medium leading-tight text-ink-700">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-card border border-ink-100 bg-white p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-semibold text-ink-900">Kontenjan Uyarıları</p>
          <Link href="/admin/tours" className="text-xs font-medium text-primary-700">
            Tümünü Gör
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {lowQuotaTours.map((tour) => {
            const remaining = tour.quota - tour.quotaSold;
            const percent = Math.round((remaining / tour.quota) * 100);
            return (
              <div key={tour.id} className="flex items-center gap-3 rounded-xl border border-ink-100 p-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-lg">
                  <Image src={tour.coverImage} alt={tour.title} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="line-clamp-1 text-sm font-medium text-ink-900">{tour.title}</p>
                  <p className="text-xs text-ink-500">
                    {formatDateShortTR(tour.startDate)} · {tour.durationDays} Gün
                  </p>
                </div>
                <span className="shrink-0 text-right text-xs font-semibold text-danger-600">
                  Kalan {remaining}
                  <br />
                  <span className="text-ink-400">%{percent}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
