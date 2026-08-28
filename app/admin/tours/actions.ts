"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db/client";
import { tours } from "@/db/schema";

export type TourActionResult = { success: true } | { success: false; error: string };

const tourFormSchema = z.object({
  title: z.string().min(3, "Başlık giriniz"),
  slug: z.string().min(3, "Slug giriniz"),
  departureCity: z.string().min(2),
  price: z.coerce.number().positive("Geçerli bir fiyat giriniz"),
  startDate: z.string().min(1, "Başlangıç tarihi giriniz"),
  endDate: z.string().min(1, "Bitiş tarihi giriniz"),
  durationDays: z.coerce.number().min(1, "Gün sayısı giriniz"),
  quota: z.coerce.number().min(1, "Kontenjan giriniz"),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  description: z.string().optional(),
});

export async function createTourAction(
  _prev: TourActionResult | null,
  formData: FormData,
): Promise<TourActionResult> {
  const parsed = tourFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    departureCity: formData.get("departureCity"),
    price: formData.get("price"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
    durationDays: formData.get("durationDays"),
    quota: formData.get("quota"),
    metaTitle: formData.get("metaTitle"),
    metaDescription: formData.get("metaDescription"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Form geçersiz" };
  }

  const existing = await db.query.tours.findFirst({ where: eq(tours.slug, parsed.data.slug) });
  if (existing) {
    return { success: false, error: "Bu slug zaten kullanılıyor" };
  }

  await db.insert(tours).values({
    title: parsed.data.title,
    slug: parsed.data.slug,
    departureCity: parsed.data.departureCity,
    price: parsed.data.price,
    startDate: parsed.data.startDate,
    endDate: parsed.data.endDate,
    durationDays: parsed.data.durationDays,
    durationNights: Math.max(parsed.data.durationDays - 1, 1),
    quota: parsed.data.quota,
    coverImage: "/images/tours/kaaba-day.svg",
    status: "taslak",
    metaTitle: parsed.data.metaTitle || null,
    metaDescription: parsed.data.metaDescription || null,
    description: parsed.data.description || null,
  });

  revalidatePath("/admin/tours");
  return { success: true };
}

export async function deleteTourAction(id: number) {
  await db.delete(tours).where(eq(tours.id, id));
  revalidatePath("/admin/tours");
}
