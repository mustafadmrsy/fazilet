"use server";

import { db } from "@/db/client";
import { contactMessages } from "@/db/schema";
import { contactFormSchema } from "@/lib/validations";

export type ContactActionResult = { success: true } | { success: false; error: string };

export async function submitContactForm(
  _prev: ContactActionResult | null,
  formData: FormData,
): Promise<ContactActionResult> {
  const raw = {
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    consent: formData.get("consent") === "on",
  };

  const parsed = contactFormSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Form geçersiz" };
  }

  await db.insert(contactMessages).values({
    fullName: parsed.data.fullName,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    subject: parsed.data.subject || null,
    message: parsed.data.message,
    status: "yeni",
  });

  return { success: true };
}
