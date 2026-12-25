"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, X } from "lucide-react";

interface AboutDetailCardProps {
  title: string;
  details: string[];
  children: ReactNode;
  className?: string;
}

export function AboutDetailCard({
  title,
  details,
  children,
  className = "",
}: AboutDetailCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className={`aboutDetailTrigger aboutInteractiveCard text-start ${className}`}
        aria-haspopup="dialog"
        aria-label={`عرض تفاصيل: ${title}`}
      >
        <span className="block h-full w-full">{children}</span>
        <span className="aboutDetailHint mt-auto inline-flex min-h-9 items-center gap-2 pt-4 text-sm font-semibold text-turquoise-contrast">
          عرض التفاصيل
          <ArrowLeft aria-hidden="true" size={16} />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="aboutDetailDialog"
        aria-labelledby={titleId}
        onClose={() => {
          setIsOpen(false);
          triggerRef.current?.focus();
        }}
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && dialogRef.current?.open) {
            event.preventDefault();
            dialogRef.current.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setIsOpen(false);
          }
        }}
      >
        <article className="aboutDetailSurface">
          <div className="flex items-start justify-between gap-5">
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-wide text-turquoise-contrast">
                قوام المسار
              </p>
              <h2
                id={titleId}
                className="mt-2 text-2xl font-bold leading-relaxed text-navy sm:text-3xl"
              >
                {title}
              </h2>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => setIsOpen(false)}
              className="aboutDetailClose inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-navy/10 bg-white text-navy transition-colors hover:border-turquoise hover:bg-off-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              aria-label="إغلاق التفاصيل"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {details.map((detail, index) => (
              <p
                key={`${title}-${index}`}
                className="text-base leading-8 text-gray sm:text-lg sm:leading-9"
              >
                {detail}
              </p>
            ))}
          </div>
        </article>
      </dialog>
    </>
  );
}
