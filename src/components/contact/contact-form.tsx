"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  Send,
  X,
} from "lucide-react";
import {
  contactFormSchema,
  contactInquiryTypes,
  type ContactField,
  type ContactFormValues,
} from "@/lib/contact-validation";

type FormStatus = "idle" | "validating" | "submitting" | "success" | "error";
type VisibleField = Exclude<ContactField, "website">;
type FieldErrors = Partial<Record<VisibleField, string>>;
type ToastState = { type: "success" | "error"; message: string } | null;

const initialValues: ContactFormValues = {
  fullName: "",
  email: "",
  phone: "",
  inquiryType: "general",
  subject: "",
  message: "",
  website: "",
};

const fieldNames: VisibleField[] = [
  "fullName",
  "email",
  "phone",
  "inquiryType",
  "subject",
  "message",
];

function readFieldErrors(value: unknown): FieldErrors {
  if (!value || typeof value !== "object") return {};

  const received = value as Record<string, unknown>;
  const errors: FieldErrors = {};
  for (const name of fieldNames) {
    if (typeof received[name] === "string") {
      errors[name] = received[name];
    }
  }
  return errors;
}

function ContactToast({
  toast,
  onDismiss,
}: {
  toast: NonNullable<ToastState>;
  onDismiss: () => void;
}) {
  const isSuccess = toast.type === "success";
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div
      className={`contactToast contactToast--${toast.type}`}
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
    >
      <Icon aria-hidden="true" size={23} />
      <p>{toast.message}</p>
      <button
        type="button"
        className="contactToast__dismiss"
        onClick={onDismiss}
        aria-label="إغلاق التنبيه"
      >
        <X aria-hidden="true" size={18} />
      </button>
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [toast, setToast] = useState<ToastState>(null);
  const inFlight = useRef(false);
  const toastTimer = useRef<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(
    () => () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!toast) return;
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(
      () => setToast(null),
      toast.type === "success" ? 5000 : 6500,
    );

    return () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, [toast]);

  function showToast(nextToast: NonNullable<ToastState>) {
    setToast(nextToast);
  }

  function setErrorToast(message: string) {
    showToast({ type: "error", message });
  }

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.currentTarget;
    if (!fieldNames.includes(name as VisibleField)) return;

    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setStatus((current) =>
      current === "success" || current === "error" ? "idle" : current,
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    inFlight.current = true;
    setToast(null);
    setFieldErrors({});
    setStatus("validating");

    const validation = contactFormSchema.safeParse(values);
    if (!validation.success) {
      const errors: FieldErrors = {};
      for (const issue of validation.error.issues) {
        const field = issue.path[0];
        if (
          typeof field === "string" &&
          fieldNames.includes(field as VisibleField) &&
          !errors[field as VisibleField]
        ) {
          errors[field as VisibleField] = issue.message;
        }
      }

      setFieldErrors(errors);
      setStatus("error");
      setErrorToast("يرجى مراجعة الحقول المطلوبة وتصحيح البيانات المدخلة.");
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus();
      });
      inFlight.current = false;
      return;
    }

    setStatus("submitting");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
        signal: controller.signal,
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      const responseData =
        payload && typeof payload === "object"
          ? (payload as Record<string, unknown>)
          : null;

      if (response.ok && responseData?.ok === true) {
        const submittedValues = values;
        setValues((current) =>
          fieldNames.every((name) => current[name] === submittedValues[name]) &&
          current.website === submittedValues.website
            ? initialValues
            : current,
        );
        setFieldErrors({});
        setStatus("success");
        showToast({
          type: "success",
          message: "تم إرسال رسالتك بنجاح، شكرًا لتواصلك مع قوام المسار.",
        });
        return;
      }

      const code =
        typeof responseData?.code === "string" ? responseData.code : "UNKNOWN";

      if (code === "VALIDATION_ERROR") {
        const errors = readFieldErrors(responseData?.fieldErrors);
        setFieldErrors(errors);
        setStatus("error");
        setErrorToast("يرجى مراجعة الحقول المطلوبة وتصحيح البيانات المدخلة.");
        window.requestAnimationFrame(() => {
          formRef.current
            ?.querySelector<HTMLElement>('[aria-invalid="true"]')
            ?.focus();
        });
        return;
      }

      setStatus("error");
      if (response.status === 429 || code === "RATE_LIMITED") {
        setErrorToast(
          "تم تجاوز عدد المحاولات المسموح. يرجى الانتظار قليلًا ثم المحاولة مجددًا.",
        );
      } else if (response.status === 504 || code === "TIMEOUT") {
        setErrorToast(
          "استغرق إرسال الرسالة وقتًا أطول من المعتاد. يرجى المحاولة مجددًا.",
        );
      } else if (code === "SERVICE_NOT_CONFIGURED") {
        setErrorToast(
          "تعذر إرسال الرسالة حاليًا. يرجى التواصل عبر البريد أو الهاتف.",
        );
      } else {
        setErrorToast("تعذر إرسال رسالتك حاليًا، يرجى المحاولة مرة أخرى.");
      }
    } catch (error) {
      setStatus("error");
      if (controller.signal.aborted) {
        setErrorToast(
          "انتهت مهلة الاتصال. يرجى التحقق من اتصالك والمحاولة مرة أخرى.",
        );
      } else if (error instanceof TypeError || navigator.onLine === false) {
        setErrorToast(
          "تعذر الاتصال بالخادم. تحقق من اتصال الإنترنت وحاول مجددًا.",
        );
      } else {
        setErrorToast("تعذر إرسال رسالتك حاليًا، يرجى المحاولة مرة أخرى.");
      }
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
      setStatus((current) => (current === "submitting" ? "idle" : current));
    }
  }

  const isSubmitting = status === "submitting" || status === "validating";

  return (
    <>
      <form
        ref={formRef}
        className="contactForm"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
      >
        <div className="contactForm__heading">
          <p>نموذج التواصل</p>
          <h2 id="contact-form-title">أرسل استفسارك</h2>
          <span>الحقول ذات العلامة * مطلوبة</span>
        </div>

        <div className="contactForm__fields">
          <div className="contactField">
            <label htmlFor="contact-full-name">الاسم الكامل *</label>
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
              value={values.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? "contact-full-name-error" : undefined}
            />
            {fieldErrors.fullName && (
              <span id="contact-full-name-error" className="contactField__error">
                {fieldErrors.fullName}
              </span>
            )}
          </div>

          <div className="contactField">
            <label htmlFor="contact-email">البريد الإلكتروني *</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={254}
              required
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            />
            {fieldErrors.email && (
              <span id="contact-email-error" className="contactField__error">
                {fieldErrors.email}
              </span>
            )}
          </div>

          <div className="contactField">
            <label htmlFor="contact-phone">رقم الهاتف *</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={24}
              required
              value={values.phone}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
            />
            {fieldErrors.phone && (
              <span id="contact-phone-error" className="contactField__error">
                {fieldErrors.phone}
              </span>
            )}
          </div>

          <div className="contactField">
            <label htmlFor="contact-inquiry-type">نوع الاستفسار *</label>
            <select
              id="contact-inquiry-type"
              name="inquiryType"
              required
              value={values.inquiryType}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.inquiryType)}
              aria-describedby={
                fieldErrors.inquiryType ? "contact-inquiry-type-error" : undefined
              }
            >
              <option value="" disabled>اختر نوع الاستفسار</option>
              {contactInquiryTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            {fieldErrors.inquiryType && (
              <span id="contact-inquiry-type-error" className="contactField__error">
                {fieldErrors.inquiryType}
              </span>
            )}
          </div>

          <div className="contactField contactField--full">
            <label htmlFor="contact-subject">عنوان الرسالة *</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={150}
              required
              value={values.subject}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.subject)}
              aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
            />
            {fieldErrors.subject && (
              <span id="contact-subject-error" className="contactField__error">
                {fieldErrors.subject}
              </span>
            )}
          </div>

          <div className="contactField contactField--full">
            <label htmlFor="contact-message">تفاصيل الرسالة *</label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              maxLength={5000}
              required
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
            />
            {fieldErrors.message && (
              <span id="contact-message-error" className="contactField__error">
                {fieldErrors.message}
              </span>
            )}
          </div>
        </div>

        <div className="contactForm__trap" aria-hidden="true">
          <label htmlFor="contact-website">اترك هذا الحقل فارغًا</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) =>
              setValues((current) => ({ ...current, website: event.target.value }))
            }
          />
        </div>

        <div className="contactForm__actions">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <LoaderCircle aria-hidden="true" className="contactSpinner" size={19} />
                جارٍ إرسال الرسالة...
              </>
            ) : (
              <>
                إرسال الرسالة
                <Send aria-hidden="true" size={18} />
              </>
            )}
          </button>
          <span>ستُستخدم بياناتك للرد على استفسارك فقط.</span>
        </div>

        <p className="sr-only" aria-live="polite">
          {status === "validating"
            ? "جارٍ التحقق من البيانات"
            : status === "submitting"
              ? "جارٍ إرسال الرسالة"
              : status === "success"
                ? "تم تأكيد إرسال الرسالة"
                : ""}
        </p>
      </form>

      {toast && (
        <div className="contactToastRegion">
          <ContactToast toast={toast} onDismiss={() => setToast(null)} />
        </div>
      )}
    </>
  );
}
