import { CheckCircle2, Clock, LayoutGrid, MessageSquareText, Table2 } from "lucide-react";
import { db } from "@/db/client";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatDateShortTR } from "@/lib/utils";

export default async function AdminMessagesPage() {
  const messages = await db.query.contactMessages.findMany({
    orderBy: (m, { desc }) => desc(m.createdAt),
  });

  const newCount = messages.filter((m) => m.status === "yeni").length;
  const answeredCount = messages.filter((m) => m.status === "yanitlandi").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif-display text-xl font-bold text-ink-900">Talepler & Mesajlar</h1>
        <p className="text-sm text-ink-500">İletişim formundan gelen mesajları görüntüleyin ve yanıtlayın.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard icon={MessageSquareText} label="Toplam Mesaj" value={messages.length} />
        <StatCard icon={Clock} label="Yeni" value={newCount} iconBg="bg-accent-500/15 text-accent-600" />
        <StatCard icon={CheckCircle2} label="Yanıtlandı" value={answeredCount} iconBg="bg-success-100 text-success-600" />
      </div>

      <div className="rounded-card border border-ink-100 bg-white p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Input placeholder="Ad, konu veya mesaj ara..." />
          <Select>
            <SelectTrigger><SelectValue placeholder="Tüm Durumlar" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tüm Durumlar</SelectItem>
              <SelectItem value="yeni">Yeni</SelectItem>
              <SelectItem value="yanitlandi">Yanıtlandı</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center justify-end gap-2">
            <button className="flex items-center gap-1.5 rounded-full bg-primary-700 px-3 py-1.5 text-xs font-medium text-white">
              <Table2 className="size-3.5" />
              Tablo Görünümü
            </button>
            <button className="flex items-center gap-1.5 rounded-full border border-ink-100 px-3 py-1.5 text-xs font-medium text-ink-700">
              <LayoutGrid className="size-3.5" />
              Kart Görünümü
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-card border border-ink-100 bg-white">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Gönderen</TableHead>
                <TableHead>Konu</TableHead>
                <TableHead>Mesaj</TableHead>
                <TableHead>Tarih</TableHead>
                <TableHead>Durum</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.map((m) => (
                <TableRow key={m.id}>
                  <TableCell>
                    <p className="font-medium text-ink-900">{m.fullName}</p>
                    <p className="text-xs text-ink-500">{m.phone}</p>
                  </TableCell>
                  <TableCell className="text-sm text-ink-700">{m.subject ?? "—"}</TableCell>
                  <TableCell className="max-w-xs truncate text-sm text-ink-500">{m.message}</TableCell>
                  <TableCell className="text-xs text-ink-500">{formatDateShortTR(m.createdAt)}</TableCell>
                  <TableCell><StatusBadge status={m.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="divide-y divide-ink-100 md:hidden">
          {messages.map((m) => (
            <div key={m.id} className="p-4">
              <div className="mb-1 flex items-start justify-between gap-2">
                <p className="font-medium text-ink-900">{m.fullName}</p>
                <StatusBadge status={m.status} />
              </div>
              <p className="mb-1 text-xs text-ink-500">{m.subject}</p>
              <p className="line-clamp-2 text-xs text-ink-500">{m.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
