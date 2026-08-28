import { desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { tours, faqs, posts } from "@/db/schema";
import { HeroSearch } from "@/components/public/hero-search";
import { TourCard } from "@/components/public/tour-card";
import { WhyUsStrip } from "@/components/public/why-us-strip";
import { FaqSection } from "@/components/public/faq-section";
import { InfoHubSection } from "@/components/public/info-hub-section";
import { HowItStartsSection } from "@/components/public/how-it-starts-section";
import { MeccaMedinaWeatherPanel } from "@/components/public/mecca-medina-weather-panel";

export default async function HomePage() {
  const [featuredTours, allTours, faqList, recentPosts] = await Promise.all([
    db.query.tours.findMany({
      where: eq(tours.isFeatured, true),
      orderBy: desc(tours.createdAt),
      limit: 3,
    }),
    db.query.tours.findMany({
      where: eq(tours.status, "yayinda"),
      orderBy: desc(tours.createdAt),
      limit: 6,
    }),
    db.query.faqs.findMany({
      where: eq(faqs.isPublished, true),
      orderBy: faqs.sortOrder,
      limit: 8,
    }),
    db.query.posts.findMany({
      where: eq(posts.status, "yayinda"),
      orderBy: desc(posts.publishedAt),
      limit: 3,
    }),
  ]);

  return (
    <div className="flex flex-col gap-14 pb-16 sm:gap-16">
      <HeroSearch />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 font-serif-display text-xl font-bold tracking-wide text-ink-900 sm:text-2xl">
          ÖNE ÇIKAN UMRE TURLARI
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      <WhyUsStrip />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 font-serif-display text-xl font-bold tracking-wide text-ink-900 sm:text-2xl">
          TURLARIMIZI KEŞFEDİN
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      <FaqSection faqs={faqList} />
      <InfoHubSection posts={recentPosts} />
      <HowItStartsSection />
      <MeccaMedinaWeatherPanel />
    </div>
  );
}
