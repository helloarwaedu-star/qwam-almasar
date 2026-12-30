import nodemailer from "nodemailer";
import {
  contactFormSchema,
  contactInquiryLabels,
} from "@/lib/contact-validation";
import { checkContactRateLimit } from "@/lib/contact-rate-limit";

const MAX_BODY_BYTES = 12_000;
const SMTP_TIMEOUT_MS = 10_000;
const EMAIL_ADDRESS_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers?: HeadersInit,
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function getClientKey(request: Request) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();

  return realIp || forwardedIp || "unknown";
}

function getFieldErrors(issues: Array<{ path: PropertyKey[]; message: string }>) {
  const fieldErrors: Record<string, string> = {};

  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && field !== "website") {
      fieldErrors[field] ??= issue.message;
    }
  }

  return fieldErrors;
}

function getErrorCode(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "code" in error &&
    typeof error.code === "string"
  ) {
    return error.code;
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin) {
      try {
        if (new URL(origin).origin !== new URL(request.url).origin) {
          return jsonResponse(
            { ok: false, code: "INVALID_ORIGIN", message: "تعذر التحقق من الطلب." },
            403,
          );
        }
      } catch {
        return jsonResponse(
          { ok: false, code: "INVALID_ORIGIN", message: "تعذر التحقق من الطلب." },
          403,
        );
      }
    }

    const rateLimit = checkContactRateLimit(getClientKey(request));
    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          ok: false,
          code: "RATE_LIMITED",
          message: "تم تجاوز عدد المحاولات المسموح. يرجى الانتظار قليلًا ثم المحاولة مجددًا.",
        },
        429,
        { "Retry-After": String(rateLimit.retryAfterSeconds) },
      );
    }

    if (!request.headers.get("content-type")?.includes("application/json")) {
      return jsonResponse(
        { ok: false, code: "UNSUPPORTED_MEDIA_TYPE", message: "تعذر معالجة الطلب." },
        415,
      );
    }

    let rawBody = "";
    let bodyByteLength = 0;
    if (request.body) {
      const reader = request.body.getReader();
      const decoder = new TextDecoder("utf-8", { fatal: true });
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          bodyByteLength += value.length;
          if (bodyByteLength > MAX_BODY_BYTES) {
            await reader.cancel();
            return jsonResponse(
              { ok: false, code: "PAYLOAD_TOO_LARGE", message: "حجم الرسالة أكبر من المسموح." },
              413,
            );
          }
          rawBody += decoder.decode(value, { stream: true });
        }
        rawBody += decoder.decode();
      } catch {
        return jsonResponse(
          { ok: false, code: "INVALID_REQUEST", message: "تعذر معالجة الطلب." },
          400,
        );
      }
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse(
        { ok: false, code: "INVALID_JSON", message: "تعذر معالجة الطلب." },
        400,
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "يرجى مراجعة البيانات المدخلة.",
          fieldErrors: getFieldErrors(parsed.error.issues),
        },
        400,
      );
    }

    if (parsed.data.website) {
      return jsonResponse(
        { ok: false, code: "INVALID_REQUEST", message: "تعذر التحقق من الطلب." },
        400,
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpPort = Number(process.env.SMTP_PORT);
    const smtpSecure = process.env.SMTP_SECURE?.trim().toLowerCase();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPassword = process.env.SMTP_PASSWORD;
    const fromEmail = process.env.SMTP_FROM_EMAIL?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    if (
      !smtpHost ||
      /[\r\n]/.test(smtpHost) ||
      smtpPort !== 465 ||
      smtpSecure !== "true" ||
      !smtpUser ||
      /[\r\n]/.test(smtpUser) ||
      !EMAIL_ADDRESS_PATTERN.test(smtpUser) ||
      !smtpPassword ||
      !fromEmail ||
      /[\r\n]/.test(fromEmail) ||
      !EMAIL_ADDRESS_PATTERN.test(fromEmail) ||
      !toEmail ||
      /[\r\n]/.test(toEmail) ||
      !EMAIL_ADDRESS_PATTERN.test(toEmail)
    ) {
      return jsonResponse(
        {
          ok: false,
          code: "SERVICE_NOT_CONFIGURED",
          message: "خدمة استقبال الرسائل غير مهيأة حاليًا. يرجى التواصل عبر البريد أو الهاتف.",
        },
        503,
      );
    }

    const {
      fullName,
      email,
      phone,
      inquiryType,
      subject,
      message,
    } = parsed.data;
    const inquiryLabel = contactInquiryLabels[inquiryType];
    const text = [
      "رسالة جديدة عبر نموذج التواصل في موقع قوام المسار",
      "",
      `الاسم: ${fullName}`,
      `البريد الإلكتروني: ${email}`,
      `رقم الهاتف: ${phone || "لم يُذكر"}`,
      `نوع الاستفسار: ${inquiryLabel}`,
      `عنوان الرسالة: ${subject}`,
      "",
      "تفاصيل الرسالة:",
      message,
    ].join("\n");

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure === "true",
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
      connectionTimeout: SMTP_TIMEOUT_MS,
      greetingTimeout: SMTP_TIMEOUT_MS,
      socketTimeout: SMTP_TIMEOUT_MS,
    });
    const delivery = await transporter.sendMail({
      from: {
        name: "قوام المسار",
        address: fromEmail,
      },
      to: toEmail,
      replyTo: email,
      subject: `[${inquiryLabel}] ${subject}`,
      text,
    });
    const recipientAccepted = delivery.accepted.some((recipient) => {
      return recipient.toLowerCase() === toEmail.toLowerCase();
    });

    if (!recipientAccepted) {
      console.error("[contact] SMTP server did not accept the contact recipient");
      return jsonResponse(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "تعذر إرسال الرسالة حاليًا، يرجى المحاولة مرة أخرى.",
        },
        502,
      );
    }

    return jsonResponse({ ok: true }, 200);
  } catch (error) {
    const errorCode = getErrorCode(error);
    if (
      (error instanceof Error && error.name === "TimeoutError") ||
      errorCode === "ETIMEDOUT"
    ) {
      return jsonResponse(
        {
          ok: false,
          code: "TIMEOUT",
          message: "استغرق إرسال الرسالة وقتًا أطول من المعتاد. يرجى المحاولة مجددًا.",
        },
        504,
      );
    }

    if (errorCode) {
      console.error("[contact] SMTP delivery failed", errorCode);
      return jsonResponse(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "تعذر إرسال الرسالة حاليًا، يرجى المحاولة مرة أخرى.",
        },
        502,
      );
    }

    if (error instanceof TypeError) {
      return jsonResponse(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "تعذر إرسال الرسالة حاليًا، يرجى المحاولة مرة أخرى.",
        },
        502,
      );
    }

    console.error("[contact] Unexpected error");
    return jsonResponse(
      {
        ok: false,
        code: "INTERNAL_ERROR",
        message: "تعذر إرسال الرسالة حاليًا، يرجى المحاولة مرة أخرى.",
      },
      500,
    );
  }
}
