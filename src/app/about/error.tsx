"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/container";

export default function AboutError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("تعذر عرض صفحة من نحن.", error);
  }, [error]);

  return (
    <main id="main-content" tabIndex={-1} className="flex min-h-[60vh] items-center py-20 text-center">
      <Container className="max-w-2xl">
        <p className="text-sm font-bold text-turquoise-contrast">قوام المسار</p>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
          تعذر عرض صفحة من نحن
        </h1>
        <p className="mt-4 text-base leading-8 text-gray">
          حدث خطأ غير متوقع أثناء تحميل الصفحة. يمكنك إعادة المحاولة الآن.
        </p>
        <button
          type="button"
          onClick={retry}
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-dark-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        >
          <RefreshCw aria-hidden="true" size={18} />
          إعادة المحاولة
        </button>
      </Container>
    </main>
  );
}
