import { contactInfo } from "@/content";
import {
  contactFormSchema,
  contactInquiryLabels,
} from "@/lib/contact-validation";
import { checkContactRateLimit } from "@/lib/contact-rate-limit";

const MAX_BODY_BYTES = 12_000;
const PROVIDER_TIMEOUT_MS = 10_000;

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

    const contentLength = Number(request.headers.get("content-length"));
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse(
        { ok: false, code: "PAYLOAD_TOO_LARGE", message: "حجم الرسالة أكبر من المسموح." },
        413,
      );
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return jsonResponse(
        { ok: false, code: "PAYLOAD_TOO_LARGE", message: "حجم الرسالة أكبر من المسموح." },
        413,
      );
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

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
    if (
      !apiKey ||
      !fromEmail ||
      /[\r\n]/.test(apiKey) ||
      /[\r\n]/.test(fromEmail) ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(fromEmail)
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

    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `قوام المسار <${fromEmail}>`,
        to: [contactInfo.email],
        reply_to: email,
        subject: `[${inquiryLabel}] ${subject}`,
        text,
      }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!providerResponse.ok) {
      console.error(
        "[contact] Email provider returned HTTP status",
        providerResponse.status,
      );
      return jsonResponse(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "تعذر إرسال الرسالة حاليًا، يرجى المحاولة مرة أخرى.",
        },
        502,
      );
    }

    let providerResult: unknown;
    try {
      providerResult = await providerResponse.json();
    } catch {
      providerResult = null;
    }

    if (
      !providerResult ||
      typeof providerResult !== "object" ||
      !("id" in providerResult) ||
      typeof providerResult.id !== "string" ||
      !providerResult.id
    ) {
      console.error("[contact] Email provider returned an unexpected response");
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
    if (error instanceof Error && error.name === "TimeoutError") {
      return jsonResponse(
        {
          ok: false,
          code: "TIMEOUT",
          message: "استغرق إرسال الرسالة وقتًا أطول من المعتاد. يرجى المحاولة مجددًا.",
        },
        504,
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

    console.error(
      "[contact] Unexpected error",
      error instanceof Error ? error.name : "unknown",
    );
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
