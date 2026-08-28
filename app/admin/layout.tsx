import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminTopbar } from "@/components/layout/admin-topbar";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen bg-cream-50">
      <AdminSidebar className="hidden lg:flex" />
      <div className="flex flex-1 flex-col">
        <AdminTopbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        <footer className="flex flex-col gap-1 border-t border-ink-100 px-4 py-4 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>© 2026 Fazilet Turizm. Tüm hakları saklıdır.</span>
          <span>Versiyon 1.0.0</span>
        </footer>
      </div>
    </div>
  );
}
