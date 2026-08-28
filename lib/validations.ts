import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Ad soyad giriniz"),
  phone: z.string().min(10, "Geçerli bir telefon numarası giriniz"),
  email: z.string().email("Geçerli bir e-posta giriniz").optional().or(z.literal("")),
  subject: z.string().optional(),
  message: z.string().min(10, "Lütfen en az 10 karakter yazınız"),
  consent: z.literal(true, { message: "KVKK metnini onaylamanız gerekmektedir" }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const preRegistrationSchema = z.object({
  fullName: z.string().min(2, "Ad soyad giriniz"),
  phone: z.string().min(10, "Geçerli bir telefon numarası giriniz"),
  email: z.string().email("Geçerli bir e-posta giriniz"),
  city: z.string().min(2, "Şehir seçiniz"),
  travelerCount: z.coerce.number().min(1, "Yolcu sayısı seçiniz"),
  roomPreference: z.string().min(1, "Oda tercihi seçiniz"),
  contactPreference: z.string().optional(),
  note: z.string().max(500).optional(),
  tourId: z.coerce.number().optional(),
  consent: z.literal(true, { message: "KVKK metnini onaylamanız gerekmektedir" }),
});

export type PreRegistrationValues = z.infer<typeof preRegistrationSchema>;
