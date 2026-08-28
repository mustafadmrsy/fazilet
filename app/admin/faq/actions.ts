"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db/client";
import { faqs } from "@/db/schema";

export type FaqActionResult = { success: true } | { success: false; error: string };

const faqFormSchema = z.object({
  question: z.string().min(5, "Soru giriniz"),
  answer: z.string().min(5, "Cevap giriniz"),
  category: z.string().optional(),
  sortOrder: z.coerce.number().default(1),
  isPublished: z.coerce.boolean().default(true),
});

export async function createFaqAction(
  _prev: FaqActionResult | null,
  formData: FormData,
): Promise<FaqActionResult> {
  const parsed = faqFormSchema.safeParse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    category: formData.get("category"),
    sortOrder: formData.get("sortOrder"),
    isPublished: formData.get("isPublished") === "on",
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Form geçersiz" };
  }

  await db.insert(faqs).values({
    question: parsed.data.question,
    answer: parsed.data.answer,
    category: parsed.data.category || null,
    sortOrder: parsed.data.sortOrder,
    isPublished: parsed.data.isPublished,
  });

  revalidatePath("/admin/faq");
  return { success: true };
}
