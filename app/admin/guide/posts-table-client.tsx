"use client";

import Image from "next/image";
import { useState } from "react";
import { Eye, Folder, MoreVertical, Pencil, Plus, Tag, ListChecks } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/admin/status-badge";
import { PostFormModal } from "@/components/admin/post-form-modal";
import { formatDateShortTR } from "@/lib/utils";
import type { posts, postCategories } from "@/db/schema";

type Post = typeof posts.$inferSelect & { category?: typeof postCategories.$inferSelect | null };

export function PostsTableClient({
  posts,
  categories,
}: {
  posts: Post[];
  categories: (typeof postCategories.$inferSelect)[];
}) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif-display text-xl font-bold text-ink-900">Bilgi Rehberi</h1>
          <p className="text-sm text-ink-500">Blog yazılarınızı oluşturun, düzenleyin ve yönetin.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Folder className="size-4" />
            Kategoriler
          </Button>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="size-4" />
            Yeni Yazı Ekle
          </Button>
        </div>
      </div>

      <div className="rounded-card border border-ink-100 bg-white">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10"><Checkbox /></TableHead>
                <TableHead>Yazı</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Yazar</TableHead>
                <TableHead>Tarih</TableHead>
                <TableHead>Görüntülenme</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead>İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell><Checkbox /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative size-11 shrink-0 overflow-hidden rounded-lg">
                        <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="line-clamp-1 max-w-[220px] font-medium text-ink-900">{post.title}</p>
                        <p className="text-xs text-ink-400">{post.slug}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {post.category?.name && (
                      <span className="rounded-full bg-info-100 px-2.5 py-1 text-xs text-info-600">
                        {post.category.name}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-ink-700">{post.author}</TableCell>
                  <TableCell className="text-xs text-ink-500">
                    {post.publishedAt ? formatDateShortTR(post.publishedAt) : "—"}
                  </TableCell>
                  <TableCell className="text-sm text-ink-700">
                    {post.viewCount ? post.viewCount.toLocaleString("tr-TR") : "-"}
                  </TableCell>
                  <TableCell><StatusBadge status={post.status} /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
                        <Pencil className="size-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
                        <Eye className="size-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900">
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
          {posts.map((post) => (
            <div key={post.id} className="flex gap-3 p-4">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <p className="line-clamp-1 font-medium text-ink-900">{post.title}</p>
                  <StatusBadge status={post.status} />
                </div>
                <p className="text-xs text-ink-500">{post.author} · {post.category?.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-ink-100 p-4 text-xs text-ink-500">
          <span>{posts.length} kayıttan 1 - {Math.min(10, posts.length)} arası gösteriliyor</span>
        </div>
      </div>

      <PostFormModal open={modalOpen} onOpenChange={setModalOpen} categories={categories} />
    </div>
  );
}
