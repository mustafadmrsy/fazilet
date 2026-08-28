import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { posts } from "@/db/schema";

type Post = typeof posts.$inferSelect;

export function InfoHubSection({ posts }: { posts: Post[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-ink-100 bg-white p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-accent-500">
            Bilgi Rehberi
          </p>
          <div className="grid grid-cols-3 gap-2">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                href={`/guide/${post.slug}`}
                className="group overflow-hidden rounded-xl"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <p className="mt-1.5 line-clamp-2 text-[11px] font-medium leading-tight text-ink-700">
                  {post.title}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="mb-3 font-serif-display text-2xl font-bold text-ink-900 sm:text-3xl">
            Kutsal Yolculuğa Hazırlanın
          </h2>
          <p className="mb-5 text-sm leading-relaxed text-ink-500">
            Bilgi Rehberi sayfamızda Hac ve Umre yolculuğunuza hazırlık sürecinde ihtiyaç
            duyabileceğiniz tüm ayrıntılar yer alıyor. Gerekli evraklar, vize hazırlıkları ve
            seyahat süreciyle ilgili merak ettiğiniz açık ve anlaşılır bir dille aktarılıyor.
          </p>
          <Button asChild className="w-fit">
            <Link href="/guide">
              Yazıları Görüntüle
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
