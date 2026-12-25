"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/container";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("تعذر عرض الصفحة.", error);
  }, [error]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[70svh] flex-1 items-center py-16 text-center"
    >
      <Container className="max-w-2xl">
        <p className="text-sm font-bold tracking-wide text-turquoise-contrast">
          قوام المسار
        </p>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
          تعذر عرض الصفحة
        </h1>
        <p className="mt-4 text-base leading-8 text-gray">
          حدث خطأ غير متوقع أثناء تحميل الصفحة. يمكنك إعادة المحاولة أو العودة
          إلى الصفحة الرئيسية.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={retry}
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-dark-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <RefreshCw aria-hidden="true" size={18} />
            إعادة المحاولة
          </button>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-navy/20 bg-white px-6 py-3 font-semibold text-navy transition-colors hover:border-turquoise hover:bg-turquoise/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <ArrowRight aria-hidden="true" size={18} />
            العودة إلى الرئيسية
          </Link>
        </div>
      </Container>
    </main>
  );
}
