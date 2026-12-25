"use client";

import { useEffect } from "react";
import Link from "next/link";

const globalErrorStyles = `
  :root {
    color-scheme: light;
  }

  * {
    box-sizing: border-box;
  }

  html,
  body {
    min-height: 100%;
  }

  body {
    margin: 0;
    background: #f9fafb;
    color: #374151;
    font-family: Arial, sans-serif;
  }

  .globalErrorPage {
    display: grid;
    min-height: 100svh;
    place-items: center;
    padding: 1.5rem;
  }

  .globalErrorCard {
    position: relative;
    isolation: isolate;
    width: min(100%, 42rem);
    overflow: hidden;
    padding: clamp(2rem, 6vw, 4rem);
    border: 1px solid rgb(15 76 129 / 12%);
    border-radius: 1.5rem;
    background: #fff;
    box-shadow: 0 1.5rem 4rem rgb(10 51 87 / 10%);
    text-align: center;
  }

  .globalErrorCard::before {
    position: absolute;
    z-index: -1;
    inset-inline-start: -5rem;
    inset-block-end: -7rem;
    width: 15rem;
    aspect-ratio: 1;
    border: 1px solid rgb(20 184 166 / 20%);
    border-radius: 50%;
    content: "";
  }

  .globalErrorBrand {
    color: #0f4c81;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  .globalErrorMark {
    display: grid;
    width: 3.75rem;
    aspect-ratio: 1;
    place-items: center;
    margin: 1.5rem auto;
    border: 1px solid rgb(212 175 55 / 55%);
    border-radius: 50%;
    background: rgb(212 175 55 / 12%);
    color: #0a3357;
    font-size: 1.75rem;
    font-weight: 700;
  }

  .globalErrorTitle {
    margin: 0;
    color: #0f4c81;
    font-size: clamp(1.75rem, 5vw, 2.5rem);
    line-height: 1.3;
  }

  .globalErrorMessage {
    max-width: 34rem;
    margin: 1rem auto 0;
    color: #374151;
    font-size: 1rem;
    line-height: 2;
  }

  .globalErrorActions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-block-start: 2rem;
  }

  .globalErrorButton {
    display: inline-flex;
    min-height: 3rem;
    align-items: center;
    justify-content: center;
    padding: 0.75rem 1.5rem;
    border: 1px solid #0f4c81;
    border-radius: 0.5rem;
    background: #0f4c81;
    color: #fff;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
    text-decoration: none;
    transition: background-color 160ms ease, border-color 160ms ease;
  }

  .globalErrorButton:hover {
    border-color: #0a3357;
    background: #0a3357;
  }

  .globalErrorButton--secondary {
    border-color: rgb(15 76 129 / 22%);
    background: #fff;
    color: #0f4c81;
  }

  .globalErrorButton--secondary:hover {
    border-color: #14b8a6;
    background: #f0fdfa;
  }

  .globalErrorButton:focus-visible {
    outline: 3px solid #d4af37;
    outline-offset: 3px;
  }

  @media (max-width: 30rem) {
    .globalErrorActions {
      flex-direction: column;
    }

    .globalErrorButton {
      width: 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("تعذر عرض موقع قوام المسار.", error);
  }, [error]);

  return (
    <html lang="ar" dir="rtl">
      <head>
        <title>تعذر عرض الموقع | قوام المسار</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{globalErrorStyles}</style>
      </head>
      <body>
        <main
          id="main-content"
          tabIndex={-1}
          className="globalErrorPage"
          aria-labelledby="global-error-title"
        >
          <section className="globalErrorCard">
            <p className="globalErrorBrand">قوام المسار للاستشارات المالية والإدارية</p>
            <span className="globalErrorMark" aria-hidden="true">
              !
            </span>
            <h1 id="global-error-title" className="globalErrorTitle">
              تعذر عرض الموقع
            </h1>
            <p className="globalErrorMessage">
              حدث خطأ غير متوقع. يمكنك إعادة المحاولة أو العودة إلى الصفحة
              الرئيسية.
            </p>
            <div className="globalErrorActions">
              <button
                type="button"
                onClick={retry}
                className="globalErrorButton"
              >
                إعادة المحاولة
              </button>
              <Link
                href="/"
                className="globalErrorButton globalErrorButton--secondary"
              >
                العودة إلى الرئيسية
              </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
