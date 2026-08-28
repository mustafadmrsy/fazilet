"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db/client";
import { posts } from "@/db/schema";

export type PostActionResult = { success: true } | { success: false; error: string };

const postFormSchema = z.object({
  title: z.string().min(3, "Başlık giriniz"),
  slug: z.string().min(3, "Slug giriniz"),
  categoryId: z.coerce.number().optional(),
  status: z.string().default("taslak"),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  content: z.string().optional(),
});

export async function createPostAction(
  _prev: PostActionResult | null,
  formData: FormData,
): Promise<PostActionResult> {
  const parsed = postFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    categoryId: formData.get("categoryId") || undefined,
    status: formData.get("status") || "taslak",
    metaTitle: formData.get("metaTitle"),
    metaDescription: formData.get("metaDescription"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Form geçersiz" };
  }

  const existing = await db.query.posts.findFirst({ where: eq(posts.slug, parsed.data.slug) });
  if (existing) {
    return { success: false, error: "Bu slug zaten kullanılıyor" };
  }

  await db.insert(posts).values({
    title: parsed.data.title,
    slug: parsed.data.slug,
    categoryId: parsed.data.categoryId ?? null,
    status: parsed.data.status,
    coverImage: "/images/tours/kaaba-day.svg",
    metaTitle: parsed.data.metaTitle || null,
    metaDescription: parsed.data.metaDescription || null,
    content: parsed.data.content || null,
    publishedAt: parsed.data.status === "yayinda" ? new Date().toISOString().slice(0, 10) : null,
  });

  revalidatePath("/admin/guide");
  return { success: true };
}
