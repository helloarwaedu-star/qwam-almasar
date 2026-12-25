import { Container } from "@/components/ui/container";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

const loadingCards = Array.from({ length: 6 }, (_, index) => index);
const loadingPills = Array.from({ length: 4 }, (_, index) => index);

function SkeletonBlock({ className }: { className: string }) {
  return <span aria-hidden="true" className={`siteSkeleton block ${className}`} />;
}

export function SiteLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1"
        aria-busy="true"
        aria-label="جارٍ تحميل الصفحة"
      >
        <p className="sr-only" role="status">
          جارٍ تحميل الصفحة
        </p>

        <section className="bg-[#F4F7FA] py-10 sm:py-14" aria-hidden="true">
          <Container>
            <div className="mx-auto flex min-h-[24rem] max-w-5xl flex-col items-center justify-center gap-4 text-center sm:min-h-[28rem]">
              <SkeletonBlock className="h-3.5 w-24" />
              <SkeletonBlock className="h-9 w-[72%] max-w-3xl sm:h-12" />
              <SkeletonBlock className="h-9 w-[48%] max-w-xl sm:h-12" />
              <SkeletonBlock className="mt-3 h-3 w-full max-w-4xl" />
              <SkeletonBlock className="h-3 w-[92%] max-w-3xl" />
              <SkeletonBlock className="h-3 w-[70%] max-w-2xl" />

              <div className="mt-7 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {loadingPills.map((pill) => (
                  <SkeletonBlock
                    className="h-12 rounded-full border border-navy/10 bg-white"
                    key={pill}
                  />
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="py-12 sm:py-16 lg:py-20" aria-hidden="true">
          <Container>
            <div className="mb-8 flex flex-col gap-4 sm:mb-10">
              <SkeletonBlock className="h-7 w-[min(70%,28rem)]" />
              <SkeletonBlock className="h-3 w-full max-w-3xl" />
              <SkeletonBlock className="h-3 w-[78%] max-w-2xl" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {loadingCards.map((card) => (
                <article
                  className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-4 shadow-[0_8px_24px_rgba(10,51,87,0.06)] sm:p-5"
                  key={card}
                >
                  <SkeletonBlock className="aspect-[1.55] w-full rounded-xl" />
                  <div className="space-y-3 pt-5">
                    <SkeletonBlock className="h-5 w-3/4" />
                    <SkeletonBlock className="h-3 w-full" />
                    <SkeletonBlock className="h-3 w-[90%]" />
                    <SkeletonBlock className="h-3 w-[62%]" />
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
