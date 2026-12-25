import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { contactInfo } from "@/content";

export function AboutCTA() {
  return (
    <section
      aria-labelledby="about-cta-title"
      className="relative isolate overflow-hidden bg-dark-navy py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_10%,rgba(20,184,166,0.2),transparent_35%),linear-gradient(125deg,#0A3357,#0F4C81)]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-28 -z-10 size-80 rounded-full border border-white/10 sm:size-[28rem]"
      />
      <Container>
        <ScrollReveal className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-gold">
              الخطوة التالية تبدأ بحوار
            </p>
            <h2
              id="about-cta-title"
              className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              لنبدأ معًا رسم مسار التطور لمؤسستك
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/#contact-cta-title"
              className="aboutPrimaryButton group inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-gold px-7 font-semibold text-dark-navy hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy"
            >
              تواصل معنا
              <ArrowLeft
                aria-hidden="true"
                size={18}
                className="aboutButtonArrow transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
              />
            </Link>
            <a
              href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="aboutSecondaryButton inline-flex min-h-14 items-center justify-center rounded-lg border border-white/60 px-7 font-semibold text-white transition-colors hover:border-turquoise hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              تواصل عبر واتساب
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
