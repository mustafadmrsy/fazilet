import { Archive, Clock, FileText, Pencil, PlusCircle, Tag, Layers, ListChecks } from "lucide-react";
import { db } from "@/db/client";
import { StatCard } from "@/components/admin/stat-card";
import { PostsTableClient } from "./posts-table-client";

export default async function AdminPostsPage() {
  const [allPosts, categories] = await Promise.all([
    db.query.posts.findMany({
      orderBy: (p, { desc }) => desc(p.publishedAt),
      with: { category: true },
    }),
    db.query.postCategories.findMany(),
  ]);

  const published = allPosts.filter((p) => p.status === "yayinda").length;
  const draft = allPosts.filter((p) => p.status === "taslak").length;
  const planned = allPosts.filter((p) => p.status === "planlandi").length;
  const archived = allPosts.filter((p) => p.status === "arsiv").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon={FileText} label="Toplam Yazı" value={allPosts.length} trend="+12 bu hafta" />
        <StatCard icon={Pencil} label="Yayında" value={published} iconBg="bg-accent-500/15 text-accent-600" trend="+8 bu hafta" />
        <StatCard icon={Layers} label="Taslak" value={draft} iconBg="bg-info-100 text-info-600" trend="+3 bu hafta" />
        <StatCard icon={Clock} label="Planlanan" value={planned} iconBg="bg-purple-100 text-purple-600" trend="+1 bu hafta" />
        <StatCard icon={Archive} label="Arşiv" value={archived} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        <PostsTableClient posts={allPosts} categories={categories} />

        <div className="rounded-card border border-ink-100 bg-white p-5">
          <p className="mb-3 font-semibold text-ink-900">Hızlı İşlemler</p>
          <div className="space-y-2">
            {[
              { icon: PlusCircle, title: "Yeni Yazı Ekle", desc: "Blog yazısı oluşturun", bg: "bg-primary-100 text-primary-700" },
              { icon: Tag, title: "Kategori Yönet", desc: "Kategori ekle/düzenle", bg: "bg-accent-500/15 text-accent-600" },
              { icon: ListChecks, title: "Etiket Yönet", desc: "Etiketleri yönetin", bg: "bg-info-100 text-info-600" },
              { icon: Layers, title: "Toplu İşlemler", desc: "Seçilen yazılarla işlem yap", bg: "bg-purple-100 text-purple-600" },
            ].map((item) => (
              <button
                key={item.title}
                className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-ink-50"
              >
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${item.bg}`}>
                  <item.icon className="size-4" />
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink-900">{item.title}</span>
                  <span className="block text-xs text-ink-500">{item.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
