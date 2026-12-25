import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { Container } from "@/components/ui/container";
import { contactInfo } from "@/content";

interface BrandCTAProps {
  id: string;
  title: string;
  description: string;
  eyebrow?: string;
  children?: ReactNode;
}

export function BrandCTA({
  id,
  title,
  description,
  eyebrow,
  children,
}: BrandCTAProps) {
  const whatsappHref = `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`;

  return (
    <section className="brandCta" aria-labelledby={id}>
      <Container>
        <div className="brandCtaFrame">
          <Image
            src="/images/home/cta-architecture.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, calc(100vw - 32px)"
            className="brandCtaBackgroundImage"
          />
          <div aria-hidden="true" className="brandCtaOverlay" />
          <ScrollReveal className="brandCtaPanel" variant="fade">
            <div className="brandCtaCopy">
              {eyebrow ? <p className="brandCtaEyebrow">{eyebrow}</p> : null}
              <h2 id={id} className="brandCtaTitle">
                {title}
              </h2>
              <p className="brandCtaDescription">{description}</p>
              <div className="brandCtaActions">
                <Link href="/contact" className="brandCtaPrimaryAction">
                  تواصل معنا
                  <ArrowLeft aria-hidden="true" size={18} />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brandCtaSecondaryAction"
                >
                  تواصل عبر واتساب
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {children}
      </Container>
    </section>
  );
}
