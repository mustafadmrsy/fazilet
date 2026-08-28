import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { formatDateShortTR } from "@/lib/utils";
import type { posts, postCategories } from "@/db/schema";

type Post = typeof posts.$inferSelect & { category?: typeof postCategories.$inferSelect | null };

export function ArticleCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/guide/${post.slug}`}
      className="group overflow-hidden rounded-card border border-ink-100 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        {post.category && (
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-accent-500">
            {post.category.name}
          </p>
        )}
        <h3 className="mb-1.5 line-clamp-2 font-semibold text-ink-900">{post.title}</h3>
        {post.excerpt && (
          <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-ink-500">{post.excerpt}</p>
        )}
        <div className="flex items-center gap-3 text-[11px] text-ink-500">
          {post.publishedAt && (
            <span className="flex items-center gap-1">
              <Calendar className="size-3" />
              {formatDateShortTR(post.publishedAt)}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock className="size-3" />
            {post.readMinutes} dk okuma
          </span>
        </div>
      </div>
    </Link>
  );
}
