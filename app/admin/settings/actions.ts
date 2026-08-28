"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db/client";
import { siteSettings } from "@/db/schema";

export async function updateSiteSettingsAction(_prev: unknown, formData: FormData) {
  const entries = Array.from(formData.entries());

  for (const [key, value] of entries) {
    const stringValue = typeof value === "string" ? value : "";
    await db
      .insert(siteSettings)
      .values({ key, value: stringValue })
      .onConflictDoUpdate({ target: siteSettings.key, set: { value: stringValue } });
  }

  revalidatePath("/admin/settings");
  return { success: true as const };
}
