import { z } from "zod";

export const contactInquiryTypes = [
  { value: "general", label: "استفسار عام" },
  { value: "consulting", label: "طلب خدمة استشارية" },
  { value: "training", label: "طلب برنامج تدريبي" },
  { value: "partnership", label: "شراكة" },
  { value: "other", label: "أخرى" },
] as const;

const contactInquiryValues = [
  "general",
  "consulting",
  "training",
  "partnership",
  "other",
] as const;

export const contactFormSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "يرجى إدخال الاسم الكامل.")
      .max(100, "يجب ألا يتجاوز الاسم 100 حرف.")
      .refine((value) => !/[\u0000-\u001f\u007f\r\n]/.test(value), {
        message: "يحتوي الاسم على رموز غير صالحة.",
      }),
    email: z
      .string()
      .trim()
      .max(254, "يجب ألا يتجاوز البريد الإلكتروني 254 حرفًا.")
      .email("يرجى إدخال بريد إلكتروني صحيح."),
    phone: z
      .string()
      .trim()
      .min(8, "يرجى إدخال رقم هاتف صحيح.")
      .max(24, "يجب ألا يتجاوز رقم الهاتف 24 خانة.")
      .refine(
        (value) =>
          /^[+＋]?[\p{N}\s().-]{8,24}$/u.test(value) &&
          [...value].filter((character) => /\p{N}/u.test(character)).length >= 8,
        "يرجى إدخال رقم هاتف صحيح.",
      ),
    inquiryType: z.enum(contactInquiryValues, {
      error: "يرجى اختيار نوع الاستفسار.",
    }),
    subject: z
      .string()
      .trim()
      .min(3, "يرجى إدخال عنوان للرسالة (3 أحرف على الأقل).")
      .max(150, "يجب ألا يتجاوز عنوان الرسالة 150 حرفًا.")
      .refine((value) => !/[\u0000-\u001f\u007f\r\n]/.test(value), {
        message: "يحتوي العنوان على رموز غير صالحة.",
      }),
    message: z
      .string()
      .trim()
      .min(10, "يرجى كتابة تفاصيل الرسالة (10 أحرف على الأقل).")
      .max(5000, "يجب ألا تتجاوز تفاصيل الرسالة 5000 حرف.")
      .refine(
        (value) =>
          !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value) &&
          !/\r/.test(value),
        {
          message: "تحتوي الرسالة على رموز غير صالحة.",
        },
      ),
    website: z.string().max(200).optional(),
  })
  .strict();

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type ContactField = keyof ContactFormValues;

export const contactInquiryLabels: Record<
  ContactFormValues["inquiryType"],
  string
> = Object.fromEntries(
  contactInquiryTypes.map(({ value, label }) => [value, label]),
) as Record<ContactFormValues["inquiryType"], string>;
