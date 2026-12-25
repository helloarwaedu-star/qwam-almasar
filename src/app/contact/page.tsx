import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/ui/container";
import { contactInfo } from "@/content";
import "./contact-page.css";

export const metadata: Metadata = {
  title: "تواصل معنا | قوام المسار للاستشارات المالية والإدارية",
  description:
    "تواصل مع قوام المسار للاستشارات المالية والإدارية للاستفسار عن الخدمات أو البرامج التدريبية ومناقشة احتياجات منشأتك.",
};

export default function ContactPage() {
  return (
    <div className="contactPage flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="contactHero" aria-labelledby="contact-title">
          <Container className="contactHero__inner">
            <div className="contactHero__copy">
              <nav aria-label="مسار التنقل" className="contactBreadcrumb">
                <ol>
                  <li><Link href="/">الرئيسية</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">تواصل معنا</li>
                </ol>
              </nav>
              <p className="contactEyebrow">نبدأ بالاستماع لاحتياجكم</p>
              <h1 id="contact-title">تواصل معنا</h1>
              <p>
                نسعد بتواصلكم مع قوام المسار للاستشارات المالية والإدارية. يسعد
                فريقنا باستقبال استفساراتكم وطلباتكم ومناقشة احتياجاتكم لتقديم
                الحلول المناسبة.
              </p>
            </div>
            <div className="contactHero__mark" aria-hidden="true">
              <span className="contactHero__markRing contactHero__markRing--outer" />
              <span className="contactHero__markRing contactHero__markRing--inner" />
              <span className="contactHero__markCore">
                <MessageCircle size={34} strokeWidth={1.4} />
              </span>
            </div>
          </Container>
        </section>

        <section className="contactWorkspace" aria-labelledby="contact-form-title">
          <Container className="contactWorkspace__grid">
            <div className="contactWorkspace__form">
              <ContactForm />
            </div>
            <aside className="contactInfoPanel" aria-labelledby="contact-info-title">
              <p className="contactInfoPanel__eyebrow">قنوات التواصل</p>
              <h2 id="contact-info-title">يسعدنا استقبال رسالتكم</h2>
              <p className="contactInfoPanel__intro">
                اختاروا الطريقة الأنسب لكم، وسنكون سعداء بالتعرف على استفساركم
                ومناقشة احتياجاتكم.
              </p>

              <div className="contactInfoList">
                <a
                  className="contactInfoCard"
                  href={`mailto:${contactInfo.email}`}
                >
                  <span className="contactInfoCard__icon">
                    <Mail aria-hidden="true" size={21} />
                  </span>
                  <span className="contactInfoCard__copy">
                    <small>البريد الإلكتروني</small>
                    <strong dir="ltr">{contactInfo.email}</strong>
                  </span>
                  <ArrowLeft aria-hidden="true" size={17} />
                </a>
                <a
                  className="contactInfoCard"
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                >
                  <span className="contactInfoCard__icon">
                    <Phone aria-hidden="true" size={21} />
                  </span>
                  <span className="contactInfoCard__copy">
                    <small>الهاتف</small>
                    <strong dir="ltr">{contactInfo.phone}</strong>
                  </span>
                  <ArrowLeft aria-hidden="true" size={17} />
                </a>
                <a
                  className="contactInfoCard"
                  href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contactInfoCard__icon">
                    <MessageCircle aria-hidden="true" size={21} />
                  </span>
                  <span className="contactInfoCard__copy">
                    <small>واتساب</small>
                    <strong dir="ltr">{contactInfo.whatsapp}</strong>
                  </span>
                  <ArrowLeft aria-hidden="true" size={17} />
                </a>
              </div>

              <div className="contactInfoPanel__note">
                <span aria-hidden="true" />
                <p>
                  ترحب قوام المسار باستقبال استفساراتكم وطلبات الخدمات
                  الاستشارية والبرامج التدريبية، ومناقشة الحلول المناسبة
                  لاحتياجاتكم.
                </p>
              </div>
            </aside>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
