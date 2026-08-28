import { eq, ne, desc } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Baby,
  BookUser,
  Calendar,
  Camera,
  Clock,
  FileText,
  Headphones,
  Info,
  Share2,
  Stamp,
  Syringe,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { db } from "@/db/client";
import { posts } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { formatDateShortTR } from "@/lib/utils";

const tocItems = [
  "Pasaport",
  "Vize",
  "Sağlık Belgeleri",
  "Çocuklar İçin Belgeler",
  "Fotoğraf",
  "Ek Bilgiler",
  "Sık Sorulan Sorular",
];

const requiredDocs = [
  {
    icon: BookUser,
    title: "Pasaport",
    text: "Umre yolculuğu için pasaportunuzun dönüş tarihinizden itibaren en az 6 ay geçerlilik süresinin bulunması gerekmektedir. Pasaportunuzda yıpranma, kopma gibi durumlar olmamalıdır.",
    note: "Pasaportunuzun en az 2 boş sayfası olmalıdır.",
  },
  {
    icon: Stamp,
    title: "Vize",
    text: "Umre vizesi, seyahat acentesi aracılığıyla alınır. Vize işlemleri acentemiz tarafından gerçekleştirilmekte olup, tarafınızdan ek bir işlem yapmanıza gerek yoktur.",
    note: "Vize süreci ortalama 3-7 iş günü içerisinde tamamlanmaktadır.",
  },
  {
    icon: Syringe,
    title: "Sağlık Belgeleri",
    text: "Umre yolculuğu için zorunlu aşı (menenjit) belgelendirmesi gerekmektedir. Aşı, yolculuk tarihinden en az 10 gün, en fazla 3 yıl önce yapılmış olmalıdır.",
    note: "Aşı belgeniz, barkodlu ve uluslararası geçerliliğe sahip olmalıdır.",
  },
  {
    icon: Baby,
    title: "Çocuklar İçin Belgeler",
    text: "18 yaş altı çocukların umre yolculuğu için anne-baba ile birlikte seyahat etmesi gerekmektedir. Ebeveynlerden biriyle seyahat edecek çocuklar için muvafakatname istenebilir.",
    note: "Muvafakatname, noter onaylı ve yeni tarihli olmalıdır.",
  },
  {
    icon: Camera,
    title: "Fotoğraf",
    text: "Son 6 ay içerisinde çekilmiş 2 adet biyometrik fotoğraf gerekmektedir. Fotoğrafların arka fonu beyaz olmalı ve yüz net bir şekilde görünmelidir.",
    note: "Fotoğraf ölçüsü 5x6 cm olmalıdır.",
  },
];

export default async function ArticleDetailPage(props: PageProps<"/guide/[slug]">) {
  const { slug } = await props.params;

  const post = await db.query.posts.findFirst({ where: eq(posts.slug, slug) });
  if (!post) notFound();

  const relatedPosts = await db.query.posts.findMany({
    where: ne(posts.slug, slug),
    orderBy: desc(posts.publishedAt),
    limit: 3,
  });

  return (
    <div className="pb-16">
      <div className="relative overflow-hidden bg-primary-500 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-3 max-w-2xl font-serif-display text-2xl font-bold uppercase text-white sm:text-4xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mb-5 max-w-2xl text-sm text-white/90">{post.excerpt}</p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            {post.publishedAt && (
              <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs text-white">
                <Calendar className="size-3.5" />
                {formatDateShortTR(post.publishedAt)}
              </span>
            )}
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs text-white">
              <Clock className="size-3.5" />
              {post.readMinutes} Dk. Okuma
            </span>
            <button className="flex items-center gap-1.5 rounded-full bg-accent-500 px-4 py-1.5 text-xs font-semibold text-white">
              Paylaş
              <Share2 className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="mb-1 font-serif-display text-2xl font-bold text-ink-900">
              Umre İçin Hangi Evraklar Gerekli?
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-ink-500">
              Umre ibadetinizi yerine getirebilmeniz için bazı resmi evrakları hazırlamanız
              gerekmektedir. Güncel mevzuata göre gerekli evraklar aşağıda listelenmiştir.
            </p>

            <div className="space-y-6">
              {requiredDocs.map((doc, i) => (
                <div key={doc.title}>
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary-200 text-primary-700">
                      <doc.icon className="size-5" />
                    </span>
                    <h3 className="font-semibold text-ink-900">
                      {i + 1}. {doc.title}
                    </h3>
                  </div>
                  <p className="mb-3 pl-14 text-sm leading-relaxed text-ink-500">{doc.text}</p>
                  <div className="ml-14 flex items-start gap-2 rounded-xl bg-ink-50 px-4 py-3 text-xs text-ink-700">
                    <Info className="mt-0.5 size-3.5 shrink-0" />
                    {doc.note}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-accent-500/10 p-5">
              <FileText className="mt-0.5 size-6 shrink-0 text-accent-600" />
              <div>
                <p className="mb-1 font-semibold text-ink-900">Evraklarınızı Zamanında Hazırlayın</p>
                <p className="text-sm text-ink-700">
                  Seyahatinizden en az 1 ay önce evraklarınızı tamamlamanızı öneririz. Böylece
                  işlemleriniz daha hızlı ilerler ve son güne bırakmamış olursunuz.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-ink-100 bg-white p-5 sm:flex-row">
              <div>
                <p className="font-semibold text-ink-900">Bu yazı sizin için faydalı oldu mu?</p>
                <p className="text-sm text-ink-500">Geri bildiriminiz, daha iyi içerikler sunmamıza yardımcı olur.</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <ThumbsUp className="size-4" />
                  Faydalı Oldu
                </Button>
                <Button variant="outline" size="sm">
                  <ThumbsDown className="size-4" />
                  Faydalı Olmadı
                </Button>
              </div>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-card border border-ink-100 bg-white p-5">
              <p className="mb-3 font-semibold text-ink-900">İçindekiler</p>
              <ul className="space-y-2.5 text-sm">
                {tocItems.map((item, i) => (
                  <li key={item}>
                    <a
                      href="#"
                      className={
                        i === 0
                          ? "font-medium text-primary-700"
                          : "text-ink-500 hover:text-ink-900"
                      }
                    >
                      {i + 1}. {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-ink-100 bg-white p-5">
              <p className="mb-3 font-semibold text-ink-900">İlgili Yazılar</p>
              <div className="space-y-3">
                {relatedPosts.map((related) => (
                  <Link key={related.id} href={`/guide/${related.slug}`} className="flex gap-3">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                      <Image src={related.coverImage} alt={related.title} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="line-clamp-2 text-sm font-medium text-ink-900">{related.title}</p>
                      {related.publishedAt && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-ink-500">
                          <Calendar className="size-3" />
                          {formatDateShortTR(related.publishedAt)}
                          <Clock className="ml-1.5 size-3" />
                          {related.readMinutes} dk okuma
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-card border border-ink-100 bg-cream-50 p-5">
              <Headphones className="mb-2 size-6 text-primary-700" />
              <p className="mb-1 font-semibold text-ink-900">Uzmanımıza Sorun</p>
              <p className="mb-3 text-sm text-ink-500">
                Merak ettiğiniz bir konu mu var? Uzman ekibimiz size yardımcı olmaktan
                mutluluk duyar.
              </p>
              <Button asChild size="sm">
                <Link href="/contact">
                  <Headphones className="size-4" />
                  Bize Ulaşın
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const allPosts = await db.query.posts.findMany({ columns: { slug: true } });
  return allPosts.map((p) => ({ slug: p.slug }));
}
