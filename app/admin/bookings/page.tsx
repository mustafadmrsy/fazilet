import Image from "next/image";
import { CheckCircle2, Clock, Handshake, MessageCircle, Phone, Send, UserCheck, XCircle, MoreVertical } from "lucide-react";
import { db } from "@/db/client";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { formatDateShortTR } from "@/lib/utils";

export default async function AdminBookingsPage() {
  const bookings = await db.query.bookingRequests.findMany({
    orderBy: (b, { desc }) => desc(b.createdAt),
    with: { tour: true },
  });

  const counts = bookings.reduce<Record<string, number>>((acc, b) => {
    acc[b.status] = (acc[b.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard icon={MessageCircle} label="Toplam Talep" value={bookings.length} trend="+28 bu hafta" />
        <StatCard icon={Clock} label="Yeni" value={counts.yeni ?? 0} iconBg="bg-accent-500/15 text-accent-600" trend="+12 bu hafta" />
        <StatCard icon={UserCheck} label="Görüşülüyor" value={counts.gorusuluyor ?? 0} iconBg="bg-info-100 text-info-600" trend="+8 bu hafta" />
        <StatCard icon={Send} label="Teklif Gönderildi" value={counts.teklif_gonderildi ?? 0} iconBg="bg-purple-100 text-purple-600" trend="+4 bu hafta" />
        <StatCard icon={CheckCircle2} label="Kesinleşti" value={counts.kesinlesti ?? 0} iconBg="bg-success-100 text-success-600" trend="+3 bu hafta" />
        <StatCard icon={XCircle} label="İptal Edildi" value={counts.iptal_edildi ?? 0} iconBg="bg-danger-100 text-danger-600" trend="+2 bu hafta" />
      </div>

      <div className="rounded-card border border-ink-100 bg-white p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Input placeholder="Ad, telefon veya e-posta..." />
          <Select>
            <SelectTrigger><SelectValue placeholder="Tüm Turlar" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tüm Turlar</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger><SelectValue placeholder="Tüm Durumlar" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tüm Durumlar</SelectItem>
              <SelectItem value="yeni">Yeni</SelectItem>
              <SelectItem value="arandi">Arandı</SelectItem>
              <SelectItem value="gorusuluyor">Görüşülüyor</SelectItem>
              <SelectItem value="teklif_gonderildi">Teklif Gönderildi</SelectItem>
              <SelectItem value="kesinlesti">Kesinleşti</SelectItem>
              <SelectItem value="iptal_edildi">İptal Edildi</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger><SelectValue placeholder="Tüm Şehirler" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tüm Şehirler</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger><SelectValue placeholder="Tüm Yetkililer" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tüm Yetkililer</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-card border border-ink-100 bg-white">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Talep No</TableHead>
                <TableHead>Müşteri Bilgileri</TableHead>
                <TableHead>Tur</TableHead>
                <TableHead>Tarih</TableHead>
                <TableHead>Yolcu & Oda</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead>Kaynak</TableHead>
                <TableHead>Yetkili</TableHead>
                <TableHead>İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.requestNo}</TableCell>
                  <TableCell>
                    <p className="font-medium text-ink-900">{b.fullName}</p>
                    <p className="text-xs text-ink-500">{b.phone}</p>
                    {b.email && <p className="text-xs text-ink-400">{b.email}</p>}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {b.tour && (
                        <div className="relative size-9 shrink-0 overflow-hidden rounded-lg">
                          <Image src={b.tour.coverImage} alt={b.tour.title} fill className="object-cover" />
                        </div>
                      )}
                      <p className="line-clamp-2 max-w-[140px] text-xs text-ink-700">{b.tour?.title ?? "—"}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-ink-500">{formatDateShortTR(b.createdAt)}</TableCell>
                  <TableCell className="text-xs text-ink-500">
                    {b.travelerCount} Yolcu
                    <br />
                    {b.roomPreference}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={b.status} />
                  </TableCell>
                  <TableCell className="text-xs text-ink-500">{b.source}</TableCell>
                  <TableCell className="text-xs text-ink-500">{b.assignedTo}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button className="rounded-lg p-1.5 text-primary-700 hover:bg-primary-50">
                        <Phone className="size-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-success-600 hover:bg-success-100">
                        <MessageCircle className="size-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50">
                        <MoreVertical className="size-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="divide-y divide-ink-100 md:hidden">
          {bookings.map((b) => (
            <div key={b.id} className="p-4">
              <div className="mb-1.5 flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-ink-500">{b.requestNo}</p>
                  <p className="font-medium text-ink-900">{b.fullName}</p>
                </div>
                <StatusBadge status={b.status} />
              </div>
              <p className="text-xs text-ink-500">{b.phone}</p>
              <p className="mt-1 line-clamp-1 text-xs text-ink-700">{b.tour?.title}</p>
              <div className="mt-2 flex items-center justify-between text-xs text-ink-500">
                <span>{b.travelerCount} Yolcu · {b.roomPreference}</span>
                <span>{formatDateShortTR(b.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-ink-100 p-4 text-xs text-ink-500">
          <span>{bookings.length} kayıttan 1 - {Math.min(10, bookings.length)} arası gösteriliyor</span>
          <div className="flex items-center gap-2">
            <button className="flex size-8 items-center justify-center rounded-full bg-primary-700 text-white">1</button>
            <button className="flex size-8 items-center justify-center rounded-full hover:bg-ink-50">2</button>
          </div>
        </div>
      </div>
    </div>
  );
}
