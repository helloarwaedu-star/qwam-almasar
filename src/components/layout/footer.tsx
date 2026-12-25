import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { companyInfo, contactInfo } from "@/content";
import { toArabicDigits } from "@/lib/format-arabic-digits";

const quickLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

const siteLinks = [
  { href: "/services", label: "خدماتنا" },
  { href: "/services/request-process", label: "آلية طلب الخدمات" },
  { href: "/projects", label: "المشروعات والدراسات" },
  { href: "/training-programs", label: "البرامج التدريبية" },
];

async function getBuildYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({
  arabicNumerals = false,
}: {
  arabicNumerals?: boolean;
}) {
  const currentYear = await getBuildYear();
  const formatDigits = (value: string) =>
    arabicNumerals ? toArabicDigits(value) : value;

  return (
    <footer className="mt-auto bg-[#F2F6FA] pb-5 pt-5 text-gray sm:pb-8 sm:pt-8">
      <Container>
        <div className="rounded-[1.75rem] bg-[linear-gradient(125deg,#EAF1FB_0%,#F6FBFA_54%,#E5F6F3_100%)] p-1.5 shadow-[0_18px_50px_rgba(10,51,87,0.09)] sm:p-2">
          <div className="rounded-[1.4rem] border border-white/90 bg-white/95 px-5 py-7 shadow-[0_4px_18px_rgba(10,51,87,0.04)] sm:px-8 sm:py-9 lg:px-10">
            <div className="grid gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-navy">
                    {companyInfo.shortName}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-gray">
                    {companyInfo.natureOfBusiness}
                  </p>
                </div>

                <address className="grid min-w-0 gap-2 not-italic sm:grid-cols-2">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl border border-navy/10 bg-off-white px-3 py-2 transition-[border-color,background-color,box-shadow] hover:border-turquoise/40 hover:bg-white hover:shadow-[0_6px_16px_rgba(10,51,87,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-turquoise/10 text-turquoise-contrast">
                      <Mail aria-hidden="true" size={16} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[11px] text-gray">البريد</span>
                      <span dir="ltr" className="whitespace-nowrap text-xs font-semibold text-navy sm:text-sm">
                        {contactInfo.email}
                      </span>
                    </span>
                  </a>
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                    className="flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl border border-navy/10 bg-off-white px-3 py-2 transition-[border-color,background-color,box-shadow] hover:border-turquoise/40 hover:bg-white hover:shadow-[0_6px_16px_rgba(10,51,87,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy">
                      <Phone aria-hidden="true" size={16} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[11px] text-gray">الهاتف</span>
                      <span dir="ltr" className="whitespace-nowrap text-xs font-semibold text-navy sm:text-sm">
                        {formatDigits(contactInfo.phone)}
                      </span>
                    </span>
                  </a>
                  <a
                    href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl border border-navy/10 bg-off-white px-3 py-2 transition-[border-color,background-color,box-shadow] hover:border-turquoise/40 hover:bg-white hover:shadow-[0_6px_16px_rgba(10,51,87,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 sm:col-span-2"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-turquoise/10 text-turquoise-contrast">
                      <MessageCircle aria-hidden="true" size={16} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[11px] text-gray">واتساب</span>
                      <span dir="ltr" className="whitespace-nowrap text-xs font-semibold text-navy sm:text-sm">
                        {formatDigits(contactInfo.whatsapp)}
                      </span>
                    </span>
                  </a>
                </address>
              </div>

              <nav
                aria-label="روابط الوصول السريع"
                className="grid grid-cols-2 gap-6 border-t border-navy/10 pt-6 sm:gap-8 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0"
              >
                <div>
                  <h3 className="mb-4 text-sm font-bold text-navy">
                    الوصول السريع
                  </h3>
                  <ul className="space-y-3">
                    {quickLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-flex min-h-7 items-center text-sm text-gray transition-colors hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-4 text-sm font-bold text-navy">
                    استكشف الموقع
                  </h3>
                  <ul className="space-y-3">
                    {siteLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-flex min-h-7 items-center text-sm text-gray transition-colors hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            </div>

            <div className="mt-8 border-t border-navy/10 pt-5 text-center sm:mt-9">
              <p className="text-xs leading-6 text-gray sm:text-sm">
                &copy; {formatDigits(String(currentYear))} {companyInfo.name}. جميع الحقوق محفوظة.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}