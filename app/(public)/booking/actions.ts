"use server";

import { redirect } from "next/navigation";
import { db } from "@/db/client";
import { bookingRequests } from "@/db/schema";
import { preRegistrationSchema } from "@/lib/validations";

export type PreRegistrationActionResult = { success: false; error: string } | never;

function generateRequestNo() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `FZ-${year}-${random}`;
}

export async function submitPreRegistration(
  _prev: PreRegistrationActionResult | null,
  formData: FormData,
): Promise<PreRegistrationActionResult> {
  const raw = {
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    city: formData.get("city"),
    travelerCount: formData.get("travelerCount"),
    roomPreference: formData.get("roomPreference"),
    contactPreference: formData.get("contactPreference"),
    note: formData.get("note"),
    tourId: formData.get("tourId") || undefined,
    consent: formData.get("consent") === "on",
  };

  const parsed = preRegistrationSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Form geçersiz" };
  }

  const requestNo = generateRequestNo();

  await db.insert(bookingRequests).values({
    requestNo,
    tourId: parsed.data.tourId ?? null,
    fullName: parsed.data.fullName,
    phone: parsed.data.phone,
    email: parsed.data.email,
    city: parsed.data.city,
    travelerCount: parsed.data.travelerCount,
    roomPreference: parsed.data.roomPreference,
    contactPreference: parsed.data.contactPreference || null,
    note: parsed.data.note || null,
    status: "yeni",
    source: "Web Formu",
  });

  redirect(`/booking/success?ref=${requestNo}`);
}
