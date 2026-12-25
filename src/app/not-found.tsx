import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center py-12 sm:py-20"
      >
        <Container className="max-w-4xl">
          <section
            aria-labelledby="not-found-title"
            className="relative isolate overflow-hidden rounded-3xl border border-navy/10 bg-off-white px-6 py-12 text-center shadow-[0_24px_70px_rgba(10,51,87,0.1)] sm:px-12 sm:py-16"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -end-16 -top-20 -z-10 size-64 rounded-full border border-turquoise/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -start-20 -z-10 size-72 rounded-full border border-gold/20"
            />
            <p className="text-sm font-bold tracking-[0.16em] text-navy">
              قوام المسار
            </p>
            <p
              aria-hidden="true"
              className="mt-5 text-7xl font-bold leading-none text-navy/10 sm:text-9xl"
            >
              404
            </p>
            <h1
              id="not-found-title"
              className="mt-3 text-3xl font-bold leading-tight text-navy sm:text-4xl"
            >
              الصفحة غير متاحة
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-gray sm:text-lg">
              قد يكون الرابط غير صحيح أو أن الصفحة لم تعد متاحة. يمكنك العودة
              للرئيسية أو استكشاف خدماتنا.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-dark-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                <ArrowRight aria-hidden="true" size={18} />
                العودة إلى الرئيسية
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-navy/20 bg-white px-6 py-3 font-semibold text-navy transition-colors hover:border-turquoise hover:bg-turquoise/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                استكشف خدماتنا
                <ArrowLeft aria-hidden="true" size={18} />
              </Link>
            </div>
          </section>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
