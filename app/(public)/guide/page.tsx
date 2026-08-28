import { desc, eq } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Headphones, Landmark, Mail, Mountain, Building2, Building, Briefcase, Search } from "lucide-react";
import { db } from "@/db/client";
import { posts, postCategories } from "@/db/schema";
import { ArticleCard } from "@/components/public/article-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatDateShortTR } from "@/lib/utils";

const categoryIcons: Record<string, typeof Landmark> = {
  Landmark,
  Mountain,
  Building2,
  Dome: Building,
  Briefcase,
};

export default async function InfoHubPage() {
  const [categories, postList] = await Promise.all([
    db.query.postCategories.findMany(),
    db.query.posts.findMany({
      where: eq(posts.status, "yayinda"),
      orderBy: desc(posts.publishedAt),
      with: { category: true },
    }),
  ]);

  const featured = postList[0];
  const rest = postList.slice(1, 7);

  const postCountByCategory = postList.reduce<Record<number, number>>((acc, post) => {
    if (post.categoryId) acc[post.categoryId] = (acc[post.categoryId] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="pb-16">
      <div className="relative overflow-hidden bg-primary-500 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-3 font-serif-display text-3xl font-bold text-white sm:text-4xl">
            Bilgi Ekranı
          </h1>
          <p className="max-w-xl text-sm text-white/90">
            Umre ve hac yolculuğunuzla ilgili merak ettiğiniz her şey burada. Rehber
            yazılarımızla hazırlığınızı kolaylaştırın, manevi yolculuğunuzda içiniz rahat olsun.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-300" />
          <Input placeholder="Ara" className="h-12 pl-11" />
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="w-full space-y-4 lg:w-72">
            <div className="rounded-card border border-ink-100 bg-white p-5">
              <p className="mb-3 font-semibold text-ink-900">Kategoriler</p>
              <div className="space-y-1">
                {categories.map((cat) => {
                  const Icon = categoryIcons[cat.icon] ?? Landmark;
                  return (
                    <div
                      key={cat.id}
                      className="flex items-center justify-between rounded-xl px-2 py-2 text-sm text-ink-700 hover:bg-ink-50"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="size-4 text-primary-700" />
                        {cat.name}
                      </span>
                      <span className="flex size-6 items-center justify-center rounded-full bg-ink-50 text-xs text-ink-500">
                        {postCountByCategory[cat.id] ?? 0}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-card border border-ink-100 bg-cream-50 p-5">
              <Headphones className="mb-2 size-6 text-primary-700" />
              <p className="mb-1 text-sm font-semibold text-ink-900">Yardıma mı ihtiyacınız var?</p>
              <p className="mb-3 text-xs text-ink-500">Uzman ekibimiz sorularınızı yanıtlamaya hazır.</p>
              <Button asChild size="sm" variant="primary">
                <Link href="/contact">Bize Ulaşın →</Link>
              </Button>
            </div>
          </aside>

          <div className="flex-1">
            {featured && (
              <Link
                href={`/guide/${featured.slug}`}
                className="mb-6 grid grid-cols-1 gap-0 overflow-hidden rounded-card border border-ink-100 bg-white sm:grid-cols-2"
              >
                <div className="relative aspect-[16/10] sm:aspect-auto">
                  <Image src={featured.coverImage} alt={featured.title} fill className="object-cover" />
                </div>
                <div className="flex flex-col justify-center p-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-accent-500">
                    Öne Çıkan Yazı
                  </p>
                  <h2 className="mb-3 font-serif-display text-2xl font-bold text-ink-900">
                    {featured.title}
                  </h2>
                  {featured.excerpt && (
                    <p className="mb-4 text-sm leading-relaxed text-ink-500">{featured.excerpt}</p>
                  )}
                  <div className="flex items-center gap-4 text-xs text-ink-500">
                    {featured.publishedAt && (
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3.5" />
                        {formatDateShortTR(featured.publishedAt)}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {featured.readMinutes} dk okuma
                    </span>
                  </div>
                </div>
              </Link>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              {["Önceki", "1", "2", "3", "...", "7", "Sonraki"].map((label) => (
                <button
                  key={label}
                  type="button"
                  className={
                    label === "1"
                      ? "flex size-9 items-center justify-center rounded-full bg-primary-700 text-sm font-semibold text-white"
                      : "flex h-9 items-center justify-center rounded-full border border-ink-100 px-3 text-sm text-ink-700"
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-ink-100 bg-white p-6 sm:flex-row">
          <p className="flex items-center gap-3 text-sm text-ink-700">
            <Mail className="size-6 text-primary-700" />
            <span>
              <span className="block font-semibold text-ink-900">Yeni yazılarımızdan haberdar olun</span>
              E-posta listenize katılın, en güncel rehber yazılarımız size gelsin.
            </span>
          </p>
          <div className="flex w-full gap-2 sm:w-auto">
            <Input placeholder="E-posta adresiniz" className="flex-1 sm:w-64" />
            <Button>Abone Ol</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
