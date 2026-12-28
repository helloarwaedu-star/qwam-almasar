import type { Metadata } from "next";
import "./globals.css";
import "./brand-cta.css";

export const metadata: Metadata = {
  title: "قوام المسار للاستشارات المالية والإدارية",
  description: "موقع شركة قوام المسار للاستشارات المالية والإدارية - تقديم حلول استشارية شاملة للقطاعات الحكومية والخاص وغير الربحية",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:start-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:rounded-md focus-visible:bg-white focus-visible:px-5 focus-visible:py-3 focus-visible:font-bold focus-visible:text-navy focus-visible:shadow-[0_8px_24px_rgba(10,51,87,0.2)] focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        >
          انتقل إلى المحتوى الرئيسي
        </a>
        {children}
      </body>
    </html>
  );
}