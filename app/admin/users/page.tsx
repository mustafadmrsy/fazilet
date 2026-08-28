import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { db } from "@/db/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateShortTR } from "@/lib/utils";

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const avatarColors = ["bg-primary-100 text-primary-700", "bg-accent-500/15 text-accent-600", "bg-info-100 text-info-600", "bg-purple-100 text-purple-600", "bg-success-100 text-success-600"];

export default async function AdminUsersPage() {
  const [adminUsers, siteUsers] = await Promise.all([
    db.query.adminUsers.findMany({ orderBy: (u, { asc }) => asc(u.fullName) }),
    db.query.siteUsers.findMany({ orderBy: (u, { desc }) => desc(u.createdAt) }),
  ]);

  return (
    <div className="space-y-8">
      <div className="rounded-card border border-ink-100 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="flex items-center gap-2 font-semibold text-ink-900">
              Admin Paneli Kullanıcıları
              <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs">{adminUsers.length}</span>
            </p>
            <p className="text-sm text-ink-500">Bu kullanıcılar admin paneline giriş yapabilir.</p>
          </div>
          <Button>
            <Plus className="size-4" />
            Yeni Admin Kullanıcısı Ekle
          </Button>
        </div>

        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kullanıcı</TableHead>
                <TableHead>E-posta</TableHead>
                <TableHead>Rol(ler)</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead>Son Giriş</TableHead>
                <TableHead>İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminUsers.map((user, i) => {
                const roles = JSON.parse(user.roles) as string[];
                return (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${avatarColors[i % avatarColors.length]}`}>
                          {initials(user.fullName)}
                        </span>
                        <div>
                          <p className="font-medium text-ink-900">{user.fullName}</p>
                          <p className="text-xs text-ink-500">@{user.username}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-ink-700">{user.email}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {roles.map((role) => (
                          <Badge key={role} variant={role === "Super Admin" ? "success" : "info"}>
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`flex items-center gap-1.5 text-sm ${user.status === "aktif" ? "text-success-600" : "text-danger-600"}`}>
                        <span className={`size-1.5 rounded-full ${user.status === "aktif" ? "bg-success-600" : "bg-danger-600"}`} />
                        {user.status === "aktif" ? "Aktif" : "Pasif"}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-ink-500">
                      {user.lastLoginAt ? formatDateShortTR(user.lastLoginAt) : "—"}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
                          <Pencil className="size-4" />
                        </button>
                        <button className="rounded-lg p-1.5 text-danger-600 hover:bg-danger-100">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="rounded-card border border-ink-100 bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-semibold text-ink-900">
            Kayıtlı Kullanıcılar
            <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs">{siteUsers.length}</span>
          </p>
          <p className="text-sm text-ink-500">Bu kullanıcılar web sitesi üzerinden kayıt olmuştur.</p>
          <Input placeholder="Kullanıcı ara..." className="max-w-xs" />
        </div>

        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kullanıcı</TableHead>
                <TableHead>E-posta</TableHead>
                <TableHead>Kayıt Tarihi</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead>Son Giriş</TableHead>
                <TableHead>İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {siteUsers.map((user, i) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${avatarColors[i % avatarColors.length]}`}>
                        {initials(user.fullName)}
                      </span>
                      <div>
                        <p className="font-medium text-ink-900">{user.fullName}</p>
                        <p className="text-xs text-ink-500">{user.username}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-ink-700">{user.email}</TableCell>
                  <TableCell className="text-xs text-ink-500">{formatDateShortTR(user.createdAt)}</TableCell>
                  <TableCell>
                    <span className={`flex items-center gap-1.5 text-sm ${user.status === "aktif" ? "text-success-600" : "text-danger-600"}`}>
                      <span className={`size-1.5 rounded-full ${user.status === "aktif" ? "bg-success-600" : "bg-danger-600"}`} />
                      {user.status === "aktif" ? "Aktif" : "Pasif"}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-ink-500">
                    {user.lastLoginAt ? formatDateShortTR(user.lastLoginAt) : "—"}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-2.5 py-1.5 text-xs text-ink-700 hover:bg-ink-50">
                        <Eye className="size-3.5" />
                        Detay Gör
                      </button>
                      <button className="rounded-lg p-1.5 text-danger-600 hover:bg-danger-100">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <p className="mt-3 text-xs text-ink-500">Toplam {siteUsers.length} kullanıcı</p>
      </div>
    </div>
  );
}
