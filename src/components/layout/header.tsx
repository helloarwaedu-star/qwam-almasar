"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronDown, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  allProjects,
  serviceSpecialties,
  trainingTracks,
} from "@/content";
import { toArabicDigits } from "@/lib/format-arabic-digits";

type MenuKey = "services" | "projects" | "training";

const menuLinks: { key: MenuKey; label: string }[] = [
  { key: "services", label: "خدماتنا" },
  { key: "projects", label: "أعمالنا" },
  { key: "training", label: "البرامج التدريبية" },
];

const serviceSectors = serviceSpecialties.map((specialty) => {
  const children =
    specialty.id === "consulting-services"
      ? specialty.subspecialties?.map((sector) => ({
          title: sector.title,
          href: `/services/consulting-services/${sector.id}`,
        }))
      : undefined;

  if (specialty.id === "consulting-services" && !children) {
    throw new Error("The consulting service sectors are missing.");
  }

  return {
    title: specialty.title,
    href: `/services/${specialty.id}`,
    children,
  };
});

const projectGroups = [
  {
    title: "جميع الأعمال",
    href: "/projects",
    kind: null,
  },
  {
    title: "النماذج المرتبطة بالشركة",
    href: "/projects/associated",
    kind: "associated",
  },
  {
    title: "النماذج الاستشارية المقترحة",
    href: "/projects/proposed",
    kind: "proposed",
  },
] as const;

function getActiveProjectGroup(pathname: string) {
  const exactGroup = projectGroups.find((group) => group.href === pathname);
  if (exactGroup) return exactGroup.href;

  const slug = pathname.startsWith("/projects/")
    ? pathname.slice("/projects/".length)
    : "";
  const project = allProjects.find((item) => item.slug === slug);

  if (!project) return null;
  return project.kind === "associated"
    ? "/projects/associated"
    : "/projects/proposed";
}

function NavigationLink({
  href,
  children,
  onClick,
  isActive,
  darkSurface = false,
  mobile = false,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  isActive?: boolean;
  darkSurface?: boolean;
  mobile?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`group inline-flex min-h-11 items-center whitespace-nowrap rounded-xl border text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none lg:text-base ${
        mobile ? "w-full justify-start px-4" : "px-3"
      } ${
        darkSurface ? "focus-visible:ring-white focus-visible:ring-offset-navy" : "focus-visible:ring-navy"
      } ${
        darkSurface
          ? isActive
            ? "border-white/20 bg-white text-navy shadow-sm"
            : "border-transparent text-white/85 hover:border-white/10 hover:bg-white/10 hover:text-white"
          : isActive
            ? "border-navy/10 bg-navy text-white shadow-[0_6px_16px_rgba(10,51,87,0.14)]"
            : "border-transparent text-gray hover:border-navy/5 hover:bg-white hover:text-navy hover:shadow-[0_4px_14px_rgba(10,51,87,0.07)]"
      }`}
    >
      {children}
    </Link>
  );
}

function MenuTrigger({
  menu,
  activeMenu,
  isRouteActive = false,
  onOpen,
  onToggle,
  triggerRef,
  shouldSuppressFocusOpen,
  darkSurface,
}: {
  menu: (typeof menuLinks)[number];
  activeMenu: MenuKey | null;
  isRouteActive?: boolean;
  onOpen: (key: MenuKey) => void;
  onToggle: (key: MenuKey) => void;
  triggerRef: (element: HTMLButtonElement | null) => void;
  shouldSuppressFocusOpen: () => boolean;
  darkSurface: boolean;
}) {
  const isExpanded = activeMenu === menu.key;
  const isActive = isExpanded || isRouteActive;

  return (
    <button
      ref={triggerRef}
      type="button"
      aria-expanded={isExpanded}
      aria-controls={`mega-menu-${menu.key}`}
      aria-haspopup="true"
      onMouseEnter={() => onOpen(menu.key)}
      onFocus={() => {
        if (!shouldSuppressFocusOpen()) onOpen(menu.key);
      }}
      onClick={() => onToggle(menu.key)}
      className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none lg:text-base ${
        darkSurface
          ? "focus-visible:ring-white focus-visible:ring-offset-navy"
          : "focus-visible:ring-navy"
      } ${
        darkSurface
          ? isActive
            ? "border-white/20 bg-white text-navy shadow-sm"
            : "border-transparent text-white/85 hover:border-white/10 hover:bg-white/10 hover:text-white"
          : isActive
            ? "border-navy/10 bg-navy text-white shadow-[0_6px_16px_rgba(10,51,87,0.14)]"
            : "border-transparent text-gray hover:border-navy/5 hover:bg-white hover:text-navy hover:shadow-[0_4px_14px_rgba(10,51,87,0.07)]"
      }`}
    >
      {menu.label}
      <ChevronDown
        aria-hidden="true"
        size={15}
        className={`transition-transform duration-200 motion-reduce:transition-none ${
          isExpanded ? "rotate-180" : ""
        }`}
      />
    </button>
  );
}

function ServiceMenu({
  closeMenu,
  isMobile,
  pathname,
}: {
  closeMenu: () => void;
  isMobile: boolean;
  pathname: string;
}) {
  const hasCurrentConsultingSector = serviceSectors.some((sector) =>
    sector.children?.some((child) => child.href === pathname),
  );
  const [consultingExpansionOverride, setConsultingExpansionOverride] =
    useState<{ pathname: string; expanded: boolean } | null>(null);
  const isConsultingExpanded =
    consultingExpansionOverride?.pathname === pathname
      ? consultingExpansionOverride.expanded
      : hasCurrentConsultingSector;
  const consultingSectorsId = `service-consulting-sectors-${isMobile ? "mobile" : "desktop"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
      <div className="grid content-start gap-x-8 gap-y-2 sm:grid-cols-2">
        {serviceSectors.map((sector, index) => {
          const isCurrent = pathname === sector.href;
          const hasCurrentChild =
            sector.children?.some((child) => child.href === pathname) ?? false;
          const isActive = isCurrent || hasCurrentChild;

          return (
            <section
              key={sector.href}
              className="min-w-0 rounded-2xl border border-gray/10 bg-white p-2"
            >
              <Link
                href={sector.href}
                onClick={closeMenu}
                aria-current={isCurrent ? "page" : undefined}
                className={`group flex min-h-16 items-center justify-between gap-5 rounded-xl border-s-2 py-3 pe-3 ps-2 text-lg font-bold leading-8 transition-[background-color,border-color,color] duration-200 hover:bg-off-white hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy sm:min-h-20 sm:text-xl motion-reduce:transition-none ${
                  isActive
                    ? "border-gold bg-soft-surface text-navy"
                    : "border-transparent text-navy"
                }`}
              >
                <span className="flex items-start gap-4">
                  <span className="pt-1 text-sm font-bold tracking-wider text-turquoise-contrast">
                    {toArabicDigits(String(index + 1).padStart(2, "0"))}
                  </span>
                  {sector.title}
                </span>
                <ArrowLeft
                  aria-hidden="true"
                  size={18}
                  className={`shrink-0 text-turquoise-contrast transition-all duration-200 motion-reduce:transition-none ${
                    isActive
                      ? "-translate-x-1 opacity-100"
                      : "opacity-0 group-hover:-translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                />
              </Link>

              {sector.children && (
                <div className="pb-3 ps-4 sm:ps-8">
                  {isMobile ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={isConsultingExpanded}
                        aria-controls={consultingSectorsId}
                        onClick={() =>
                          setConsultingExpansionOverride({
                            pathname,
                            expanded: !isConsultingExpanded,
                          })
                        }
                        className="flex min-h-11 w-full items-center justify-between gap-3 text-start text-sm font-semibold text-gray transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy motion-reduce:transition-none"
                      >
                        القطاعات الاستشارية
                        <ChevronDown
                          aria-hidden="true"
                          size={16}
                          className={`shrink-0 text-turquoise-contrast transition-transform duration-200 motion-reduce:transition-none ${
                            isConsultingExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        id={consultingSectorsId}
                        aria-hidden={!isConsultingExpanded}
                        inert={!isConsultingExpanded}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${
                          isConsultingExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <ul className="min-h-0 overflow-hidden border-s border-gray/15 ps-3">
                          {sector.children.map((child) => {
                            const isCurrentChild = pathname === child.href;

                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={closeMenu}
                                  aria-current={isCurrentChild ? "page" : undefined}
                                  className={`flex min-h-11 items-center rounded-e-lg border-s-2 py-2 ps-3 text-sm leading-6 transition-colors hover:bg-off-white hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy motion-reduce:transition-none ${
                                    isCurrentChild
                                      ? "border-gold bg-soft-surface font-semibold text-navy"
                                      : "border-transparent text-gray"
                                  }`}
                                >
                                  {child.title}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <ul
                      id={consultingSectorsId}
                      className="border-s border-gray/15 ps-3"
                      aria-label="قطاعات خدماتنا الاستشارية"
                    >
                      {sector.children.map((child) => {
                        const isCurrentChild = pathname === child.href;

                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeMenu}
                              aria-current={isCurrentChild ? "page" : undefined}
                              className={`flex min-h-11 items-center rounded-e-lg border-s-2 py-2 ps-3 text-sm leading-6 transition-colors hover:bg-off-white hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy motion-reduce:transition-none ${
                                isCurrentChild
                                  ? "border-gold bg-soft-surface font-semibold text-navy"
                                  : "border-transparent text-gray"
                              }`}
                            >
                              {child.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <aside className="rounded-2xl border border-navy/10 border-t-2 border-t-gold bg-off-white p-6 lg:border-t lg:border-s-2 lg:border-s-gold lg:p-7">
        <p className="text-sm font-bold text-turquoise-contrast">خدماتنا</p>
        <h3 className="mt-3 text-xl font-bold leading-8 text-navy">
          حلول استشارية تدعم تطور مؤسستك
        </h3>
        <p className="mt-3 text-base leading-7 text-gray">
          حلول إدارية ومالية وتدريبية متكاملة للجهات الحكومية والخاصة وغير
          الربحية.
        </p>
        <Link
          href="/services"
          onClick={closeMenu}
          className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-navy transition-colors hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          استكشف جميع الخدمات
          <ArrowLeft aria-hidden="true" size={17} />
        </Link>
      </aside>
    </div>
  );
}

function MegaMenuContent({
  menu,
  closeMenu,
  isMobile = false,
  pathname,
}: {
  menu: MenuKey;
  closeMenu: () => void;
  isMobile?: boolean;
  pathname: string;
}) {
  if (menu === "services") {
    return (
      <ServiceMenu
        closeMenu={closeMenu}
        isMobile={isMobile}
        pathname={pathname}
      />
    );
  }

  if (menu === "projects") {
    const activeProjectGroup = getActiveProjectGroup(pathname);

    return (
      <nav
        aria-label="أقسام الأعمال"
        className="grid gap-3 md:grid-cols-3 md:gap-5"
      >
        {projectGroups.map((group) => {
          const isCurrentPage = pathname === group.href;
          const isCurrentGroup = activeProjectGroup === group.href;
          const isGroupContainingCurrentProject =
            group.kind !== null &&
            !isCurrentPage &&
            activeProjectGroup === group.href;

          return (
            <Link
              key={group.href}
              href={group.href}
              onClick={closeMenu}
              aria-current={isCurrentPage ? "page" : undefined}
              className={`group flex min-h-16 items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-base font-semibold leading-7 transition-[background-color,border-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-turquoise hover:bg-off-white hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy motion-reduce:transform-none motion-reduce:transition-none ${
                isCurrentGroup || isGroupContainingCurrentProject
                  ? "border-gold bg-off-white text-navy shadow-sm"
                  : "border-gray/10 bg-white text-gray"
              }`}
            >
              <span>{group.title}</span>
              <ArrowLeft
                aria-hidden="true"
                size={17}
                className="shrink-0 text-turquoise-contrast transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12">
      <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {trainingTracks.map((track, index) => (
          <Link
            key={track.track}
            href={`/training-programs/${track.slug}`}
            onClick={closeMenu}
            className="group flex min-h-20 items-center justify-between gap-4 rounded-xl border border-gray/10 bg-white px-4 py-4 text-lg font-bold leading-8 text-navy transition-[background-color,border-color,color,box-shadow] hover:border-navy/15 hover:bg-off-white hover:text-turquoise-contrast hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy sm:min-h-24 sm:text-xl"
          >
            <span className="flex items-start gap-3">
              <span className="pt-1 text-xs font-bold tracking-wider text-turquoise-contrast">
                {toArabicDigits(String(index + 1).padStart(2, "0"))}
              </span>
              {track.track}
            </span>
            <ArrowLeft
              aria-hidden="true"
              size={16}
              className="shrink-0 opacity-0 transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </Link>
        ))}
      </div>
      <aside className="rounded-2xl border border-navy/10 border-t-2 border-t-gold bg-off-white p-6 lg:border-t lg:border-s-2 lg:border-s-gold lg:p-7">
        <p className="text-sm font-bold text-turquoise-contrast">التطوير المهني</p>
        <h3 className="mt-3 text-xl font-bold leading-8 text-navy">
          برامج تلبي احتياجات التطوير المؤسسي
        </h3>
        <p className="mt-3 text-base leading-7 text-gray">
          تتحدد مدة كل برنامج ومستواه ومخرجاته ومتطلبات المشاركة بعد دراسة
          الفئة المستهدفة.
        </p>
        <Link
          href="/training-programs"
          onClick={closeMenu}
          className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-navy transition-colors hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          استكشف البرامج التدريبية
          <ArrowLeft aria-hidden="true" size={17} />
        </Link>
      </aside>
    </div>
  );
}

function MobileMenuGroup({
  menu,
  expandedMenu,
  onToggle,
  onClose,
  pathname,
  isRouteActive = false,
}: {
  menu: (typeof menuLinks)[number];
  expandedMenu: MenuKey | null;
  onToggle: (key: MenuKey) => void;
  onClose: () => void;
  pathname: string;
  isRouteActive?: boolean;
}) {
  const isExpanded = expandedMenu === menu.key;

  return (
    <div
      className={`rounded-xl border ${
        isExpanded || isRouteActive
          ? "border-navy/10 bg-off-white/70"
          : "border-transparent"
      }`}
    >
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={`mobile-submenu-${menu.key}`}
        onClick={() => onToggle(menu.key)}
        className={`flex min-h-14 w-full items-center justify-between gap-4 rounded-xl border-s-2 px-4 py-3 text-start text-base font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy motion-reduce:transition-none ${
          isRouteActive || isExpanded
            ? "border-gold text-navy"
            : "border-transparent text-navy hover:bg-off-white"
        }`}
      >
        {menu.label}
        <ChevronDown
          aria-hidden="true"
          size={18}
          className={`text-turquoise-contrast transition-transform duration-200 motion-reduce:transition-none ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        id={`mobile-submenu-${menu.key}`}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className={`grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${
          isExpanded
            ? "grid-rows-[1fr] pb-3 opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <MegaMenuContent
            menu={menu.key}
            closeMenu={onClose}
            isMobile
            pathname={pathname}
          />
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const suppressFocusOpenRef = useRef(false);
  const triggerRefs = useRef<Record<MenuKey, HTMLButtonElement | null>>({
    services: null,
    projects: null,
    training: null,
  });
  const pinnedMenuRef = useRef<MenuKey | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [expandedMobileMenu, setExpandedMobileMenu] =
    useState<MenuKey | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeMenus = useCallback(() => {
    clearCloseTimer();
    pinnedMenuRef.current = null;
    setActiveMenu(null);
    setExpandedMobileMenu(null);
    setIsMobileOpen(false);
  }, [clearCloseTimer]);

  const openMenu = (key: MenuKey) => {
    clearCloseTimer();
    pinnedMenuRef.current = null;
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      if (!headerRef.current?.contains(document.activeElement)) {
        setActiveMenu(null);
      }
    }, 140);
  };

  useEffect(() => {
    if (!activeMenu && !isMobileOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        closeMenus();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      const restoreFocusToMobileToggle = isMobileOpen;
      const menuToRestoreFocus = activeMenu;
      closeMenus();
      if (restoreFocusToMobileToggle) {
        mobileToggleRef.current?.focus();
      } else {
        if (menuToRestoreFocus) {
          suppressFocusOpenRef.current = true;
          triggerRefs.current[menuToRestoreFocus]?.focus();
          window.requestAnimationFrame(() => {
            suppressFocusOpenRef.current = false;
          });
        }
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeMenu, clearCloseTimer, closeMenus, isMobileOpen]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const toggleMenu = (key: MenuKey) => {
    clearCloseTimer();
    setActiveMenu((currentMenu) => {
      if (currentMenu === key && pinnedMenuRef.current === key) {
        pinnedMenuRef.current = null;
        return null;
      }

      pinnedMenuRef.current = key;
      return key;
    });
  };

  const handleHeaderBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }
    scheduleClose();
  };

  const closeAfterNavigation = () => closeMenus();

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${
        isScrolled
          ? "border-white/10 bg-navy/95 shadow-[0_8px_24px_rgba(10,51,87,0.16)]"
          : "border-navy/10 bg-white/95 shadow-[0_4px_20px_rgba(10,51,87,0.05)]"
      }`}
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
      onBlurCapture={handleHeaderBlur}
    >
      <Container className="flex min-h-16 items-center justify-between gap-3 py-2 sm:min-h-[4.5rem] lg:min-h-[5rem]">
        <Link
          href="/"
          onClick={closeAfterNavigation}
          className={`flex shrink-0 items-center gap-2 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            isScrolled
              ? "focus-visible:ring-white focus-visible:ring-offset-navy"
              : "focus-visible:ring-navy"
          }`}
        >
          <span
            className={`flex h-9 w-auto shrink-0 items-center justify-center rounded-xl border px-2 transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none sm:h-10 lg:h-12 ${
              isScrolled
                ? "border-white/20 bg-white shadow-sm"
                : "border-navy/10 bg-white shadow-sm"
            }`}
          >
            <Image
              src="/images/qawam-symbol-transparent.png"
              alt="قوام المسار للاستشارات المالية والإدارية"
              width={1786}
              height={615}
              sizes="(min-width: 1024px) 139px, (min-width: 640px) 104px, 93px"
              className="h-full w-auto object-contain"
            />
          </span>
          {/* <span
            dir="ltr"
            className="flex shrink-0 flex-col text-left leading-tight"
          >
            <span
              className={`whitespace-nowrap text-[11px] font-bold sm:text-xs lg:text-sm ${
                isScrolled ? "text-white" : "text-navy"
              }`}
            >
              Qawaim Almasar
            </span>
            <span
              className={`mt-0.5 whitespace-nowrap text-[9px] sm:text-[10px] lg:text-xs ${
                isScrolled ? "text-white/80" : "text-gray"
              }`}
            >
              Financial &amp; Management Consulting
            </span>
          </span> */}
        </Link>

        <nav
          aria-label="القائمة الرئيسية"
          className={`hidden items-center gap-1 rounded-2xl border p-1.5 backdrop-blur-sm lg:flex ${
            isScrolled
              ? "border-white/10 bg-white/5"
              : "border-navy/5 bg-off-white/80"
          }`}
        >
          <NavigationLink
            href="/"
            onClick={closeAfterNavigation}
            isActive={pathname === "/"}
            darkSurface={isScrolled}
          >
            الرئيسية
          </NavigationLink>
          <NavigationLink
            href="/about"
            onClick={closeAfterNavigation}
            isActive={pathname === "/about"}
            darkSurface={isScrolled}
          >
            من نحن
          </NavigationLink>
          {menuLinks.map((menu) => (
            <MenuTrigger
              key={menu.key}
              menu={menu}
              activeMenu={activeMenu}
              isRouteActive={
                (menu.key === "projects" && pathname.startsWith("/projects")) ||
                (menu.key === "training" &&
                  pathname.startsWith("/training-programs")) ||
                (menu.key === "services" && pathname.startsWith("/services"))
              }
              onOpen={openMenu}
              onToggle={toggleMenu}
              triggerRef={(element) => {
                triggerRefs.current[menu.key] = element;
              }}
              shouldSuppressFocusOpen={() => suppressFocusOpenRef.current}
              darkSurface={isScrolled}
            />
          ))}
          <NavigationLink
            href="/contact"
            onClick={closeAfterNavigation}
            isActive={pathname === "/contact"}
            darkSurface={isScrolled}
          >
            تواصل معنا
          </NavigationLink>
        </nav>

        <button
          ref={mobileToggleRef}
          type="button"
          className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl border shadow-sm transition-[background-color,border-color,color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:shadow-md motion-reduce:transition-none lg:hidden ${
            isScrolled
              ? "border-white/15 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-navy"
              : "border-navy/10 bg-white text-navy hover:bg-off-white focus-visible:ring-navy"
          }`}
          aria-label={isMobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          onClick={() => {
            setIsMobileOpen((isOpen) => !isOpen);
            setActiveMenu(null);
          }}
        >
          {isMobileOpen ? (
            <X aria-hidden="true" size={25} />
          ) : (
            <Menu aria-hidden="true" size={25} />
          )}
        </button>
      </Container>

      <div
        id="mobile-menu"
        aria-hidden={!isMobileOpen}
        inert={!isMobileOpen}
        className={`absolute inset-x-0 top-full z-50 overflow-hidden rounded-b-2xl border border-t-0 border-gray/10 bg-white shadow-[0_16px_30px_rgba(10,51,87,0.12)] backdrop-blur-xl transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none lg:hidden ${
          isMobileOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav
          aria-label="القائمة الرئيسية"
          className="flex max-h-[calc(100dvh-5rem)] flex-col gap-1.5 overflow-y-auto px-4 pb-5 pt-3 sm:px-5"
        >
          <NavigationLink
            href="/"
            onClick={closeAfterNavigation}
            isActive={pathname === "/"}
            mobile
          >
            الرئيسية
          </NavigationLink>
          <NavigationLink
            href="/about"
            onClick={closeAfterNavigation}
            isActive={pathname === "/about"}
            mobile
          >
            من نحن
          </NavigationLink>
          {menuLinks.map((menu) => (
            <MobileMenuGroup
              key={menu.key}
              menu={menu}
              expandedMenu={expandedMobileMenu}
              onToggle={(key) =>
                setExpandedMobileMenu((currentMenu) =>
                  currentMenu === key ? null : key,
                )
              }
              onClose={closeAfterNavigation}
              pathname={pathname}
              isRouteActive={
                (menu.key === "projects" && pathname.startsWith("/projects")) ||
                (menu.key === "training" &&
                  pathname.startsWith("/training-programs")) ||
                (menu.key === "services" && pathname.startsWith("/services"))
              }
            />
          ))}
          <NavigationLink
            href="/contact"
            onClick={closeAfterNavigation}
            isActive={pathname === "/contact"}
            mobile
          >
            تواصل معنا
          </NavigationLink>
        </nav>
      </div>

      {menuLinks.map((menu) => {
        const isExpanded = activeMenu === menu.key;

        return (
          <div
            key={menu.key}
            id={`mega-menu-${menu.key}`}
            aria-hidden={!isExpanded}
            inert={!isExpanded}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            className={`absolute inset-x-0 top-full z-50 hidden origin-top overflow-hidden rounded-b-3xl border border-t-0 border-gray/10 bg-white shadow-[0_18px_36px_rgba(10,51,87,0.14)] backdrop-blur-xl transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none lg:block ${
              isExpanded
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <Container className="py-8 lg:py-10">
              <MegaMenuContent
                menu={menu.key}
                closeMenu={closeAfterNavigation}
                pathname={pathname}
              />
            </Container>
          </div>
        );
      })}
    </header>
  );
}
