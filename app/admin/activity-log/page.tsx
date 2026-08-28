import { History } from "lucide-react";
import { db } from "@/db/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateShortTR } from "@/lib/utils";

export default async function AdminActivityLogPage() {
  const logs = await db.query.activityLog.findMany({
    orderBy: (l, { desc }) => desc(l.createdAt),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif-display text-xl font-bold text-ink-900">İşlem Geçmişi</h1>
        <p className="text-sm text-ink-500">Admin panelinde yapılan tüm işlemlerin kaydı.</p>
      </div>

      <div className="rounded-card border border-ink-100 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kullanıcı</TableHead>
              <TableHead>İşlem</TableHead>
              <TableHead>İlgili Kayıt</TableHead>
              <TableHead>Tarih</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-medium text-ink-900">{log.actor}</TableCell>
                <TableCell>
                  <span className="flex items-center gap-2 text-sm text-ink-700">
                    <History className="size-3.5 text-primary-700" />
                    {log.action}
                  </span>
                </TableCell>
                <TableCell className="text-sm text-ink-500">{log.entityLabel}</TableCell>
                <TableCell className="text-xs text-ink-500">{formatDateShortTR(log.createdAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
