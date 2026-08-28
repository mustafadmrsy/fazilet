"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db/client";
import { announcements } from "@/db/schema";

export type AnnouncementActionResult = { success: true } | { success: false; error: string };

const announcementFormSchema = z.object({
  title: z.string().min(3, "Başlık giriniz"),
  type: z.string().default("duyuru"),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  shortDescription: z.string().optional(),
  buttonText: z.string().optional(),
  buttonLink: z.string().optional(),
  showOnHomepage: z.coerce.boolean().default(true),
  isActive: z.coerce.boolean().default(true),
});

export async function createAnnouncementAction(
  _prev: AnnouncementActionResult | null,
  formData: FormData,
): Promise<AnnouncementActionResult> {
  const parsed = announcementFormSchema.safeParse({
    title: formData.get("title"),
    type: formData.get("type") || "duyuru",
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
    shortDescription: formData.get("shortDescription"),
    buttonText: formData.get("buttonText"),
    buttonLink: formData.get("buttonLink"),
    showOnHomepage: formData.get("showOnHomepage") === "on",
    isActive: formData.get("isActive") === "on",
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Form geçersiz" };
  }

  await db.insert(announcements).values({
    title: parsed.data.title,
    type: parsed.data.type,
    startDate: parsed.data.startDate || null,
    endDate: parsed.data.endDate || null,
    shortDescription: parsed.data.shortDescription || null,
    buttonText: parsed.data.buttonText || null,
    buttonLink: parsed.data.buttonLink || null,
    showOnHomepage: parsed.data.showOnHomepage,
    isActive: parsed.data.isActive,
  });

  revalidatePath("/admin/announcements");
  return { success: true };
}
