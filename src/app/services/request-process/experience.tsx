"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Check,
  ChevronDown,
  ClipboardCheck,
  Coins,
  FileText,
  MessageCircle,
  PenLine,
  Rocket,
  Search,
  Send,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { toArabicDigits } from "@/lib/format-arabic-digits";
import { Container } from "@/components/ui/container";

const processSteps = [
  {
    id: "01",
    title: "استقبال الطلب",
    actions: "التواصل مع العميل وتحديد طبيعة الاحتياج.",
    outputs: "وصف أولي للخدمة المطلوبة.",
    sceneLabel: "استقبال الطلب",
  },
  {
    id: "02",
    title: "الاجتماع الاستكشافي",
    actions: "مناقشة الأهداف والتحديات والنطاق المتوقع.",
    outputs: "محضر احتياجات ومتطلبات.",
    sceneLabel: "الاجتماع الاستكشافي",
  },
  {
    id: "03",
    title: "دراسة الطلب",
    actions: "تقييم نطاق العمل والموارد والمدة والمخاطر.",
    outputs: "تصور فني أولي.",
    sceneLabel: "دراسة الطلب",
  },
  {
    id: "04",
    title: "تقديم العرض",
    actions: "إعداد العرض الفني والمالي والجدول الزمني.",
    outputs: "عرض رسمي للخدمة.",
    sceneLabel: "تقديم العرض",
  },
  {
    id: "05",
    title: "التعاقد",
    actions: "اعتماد النطاق والمسؤوليات والشروط.",
    outputs: "اتفاقية أو عقد خدمة.",
    sceneLabel: "التعاقد",
  },
  {
    id: "06",
    title: "التنفيذ",
    actions: "تنفيذ الأنشطة وتسليم المخرجات المرحلية.",
    outputs: "تقارير ومخرجات المشروع.",
    sceneLabel: "التنفيذ",
  },
  {
    id: "07",
    title: "المتابعة والتقييم",
    actions: "مراجعة الجودة وقياس الإنجاز والنتائج المتفق عليها.",
    outputs: "تقرير تقييم.",
    sceneLabel: "المتابعة والتقييم",
  },
  {
    id: "08",
    title: "الإغلاق",
    actions: "التسليم النهائي والتوثيق وقياس رضا العميل.",
    outputs: "تقرير ختامي وإغلاق المشروع.",
    sceneLabel: "الإغلاق",
  },
];

function ProcessScene({ index }: { index: number }) {
  const sceneIndex = index % 4;
  const step = processSteps[index];
  const displayId = toArabicDigits(step.id);

  return (
    <div
      className={`processScene processScene--${sceneIndex + 1}`}
      aria-hidden="true"
    >
      <div className="processScene__grid" />
      <div className="processScene__platform" />

      {sceneIndex === 0 && (
        <>
          <div className="processScene__phone">
            <div className="processScene__phoneTop">
              <span />
              <span />
            </div>
            <div className="processScene__phoneScreen">
              <span className="processScene__uiLabel">استقبال الطلب</span>
              <span className="processScene__uiLine processScene__uiLine--wide" />
              <span className="processScene__uiLine" />
              <span className="processScene__uiField" />
              <span className="processScene__uiButton">
                <Send size={14} />
              </span>
            </div>
          </div>
          <div className="processScene__message processScene__message--one">
            <MessageCircle size={20} />
            <span />
            <span />
          </div>
          <div className="processScene__message processScene__message--two">
            <FileText size={17} />
            <span />
          </div>
          <span className="processScene__signal processScene__signal--one" />
          <span className="processScene__signal processScene__signal--two" />
        </>
      )}

      {sceneIndex === 1 && (
        <>
          <div className="processScene__diagnosticBoard">
            <div className="processScene__boardHeader">
              <ClipboardCheck size={18} />
              <span />
            </div>
            <div className="processScene__map">
              <span />
              <span />
              <span />
              <span />
              <i />
              <i />
              <i />
            </div>
            <div className="processScene__boardFooter">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="processScene__scopeCard">
            <span className="processScene__scopeIcon">
              <Search size={17} />
            </span>
            <span />
            <span />
          </div>
          <div className="processScene__scopeNode processScene__scopeNode--one" />
          <div className="processScene__scopeNode processScene__scopeNode--two" />
          <span className="processScene__scopeLine" />
        </>
      )}

      {sceneIndex === 2 && (
        <>
          <div className="processScene__proposal">
            <div className="processScene__proposalHeader">
              <span className="processScene__proposalMark">Q</span>
              <span />
            </div>
            <span className="processScene__proposalTitle" />
            <span className="processScene__proposalLine processScene__proposalLine--wide" />
            <span className="processScene__proposalLine" />
            <div className="processScene__proposalDetails">
              <span />
              <span />
              <span />
            </div>
            <span className="processScene__proposalSignature">
              <PenLine size={17} />
            </span>
          </div>
          <div className="processScene__financeTile">
            <Coins size={19} />
            <span />
          </div>
          <div className="processScene__scheduleTile">
            <CalendarDays size={18} />
            <div>
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="processScene__chartTile">
            <ChartNoAxesColumnIncreasing size={18} />
            <span />
            <span />
            <span />
          </div>
        </>
      )}

      {sceneIndex === 3 && (
        <>
          <div className="processScene__contract">
            <div className="processScene__contractSeal">
              <BadgeCheck size={25} />
            </div>
            <span className="processScene__contractTitle" />
            <span className="processScene__contractLine processScene__contractLine--wide" />
            <span className="processScene__contractLine" />
            <span className="processScene__contractLine processScene__contractLine--short" />
            <span className="processScene__contractSign">
              <Check size={18} />
            </span>
          </div>
          <div className="processScene__launchBlock">
            <span />
            <span />
            <span />
          </div>
          <div className="processScene__launchArrow">
            <Rocket size={22} />
          </div>
          <span className="processScene__launchTrail" />
        </>
      )}

      <span className="processScene__index">{displayId}</span>
      <span className="processScene__caption">{step.sceneLabel}</span>
    </div>
  );
}

export function RequestProcessExperience() {
  const [activeStep, setActiveStep] = useState(0);
  const [showAdditionalSteps, setShowAdditionalSteps] = useState(false);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const progress = ((activeStep + 1) / processSteps.length) * 100;
  const visibleSteps = showAdditionalSteps
    ? processSteps
    : processSteps.slice(0, 4);

  useEffect(() => {
    const steps = stepRefs.current.filter(
      (step): step is HTMLElement =>
        step !== null && !step.closest('[aria-hidden="true"]'),
    );

    if (!steps.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      () => {
        const viewportCenter = window.innerHeight / 2;
        const currentStep = steps
          .map((step, index) => {
            const bounds = step.getBoundingClientRect();
            const visible = bounds.bottom > 0 && bounds.top < window.innerHeight;

            return {
              index,
              distance: visible
                ? Math.abs((bounds.top + bounds.bottom) / 2 - viewportCenter)
                : Number.POSITIVE_INFINITY,
            };
          })
          .sort((first, second) => first.distance - second.distance)[0];

        if (currentStep && Number.isFinite(currentStep.distance)) {
          setActiveStep(currentStep.index);
        }
      },
      { rootMargin: "-20% 0px -20% 0px", threshold: [0.1, 0.3, 0.55] },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, [showAdditionalSteps]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      resetPointerTilt(event);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--pointer-tilt-x", `${-vertical * 5}deg`);
    event.currentTarget.style.setProperty("--pointer-tilt-y", `${horizontal * 6}deg`);
    event.currentTarget.style.setProperty("--pointer-shift-x", `${horizontal * 8}px`);
    event.currentTarget.style.setProperty("--pointer-shift-y", `${vertical * 6}px`);
    event.currentTarget.style.setProperty("--pointer-grid-x", `${horizontal * 2}px`);
    event.currentTarget.style.setProperty("--pointer-grid-y", `${vertical * 1.5}px`);
    event.currentTarget.style.setProperty("--pointer-platform-x", `${horizontal * -1.5}px`);
    event.currentTarget.style.setProperty("--pointer-platform-y", `${vertical * -1}px`);
    event.currentTarget.style.setProperty(
      "--pointer-near-x",
      `${horizontal * 12}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-near-y",
      `${vertical * 9}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-away-x",
      `${horizontal * -12}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-away-y",
      `${vertical * -9}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-light-x",
      `${(horizontal + 0.5) * 100}%`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-light-y",
      `${(vertical + 0.5) * 100}%`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-shadow-x",
      `${horizontal * -24}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-shadow-y",
      `${28 + vertical * 18}px`,
    );
  };

  const resetPointerTilt = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--pointer-away-x", "0px");
    event.currentTarget.style.setProperty("--pointer-away-y", "0px");
    event.currentTarget.style.setProperty("--pointer-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--pointer-tilt-y", "0deg");
    event.currentTarget.style.setProperty("--pointer-shift-x", "0px");
    event.currentTarget.style.setProperty("--pointer-shift-y", "0px");
    event.currentTarget.style.setProperty("--pointer-grid-x", "0px");
    event.currentTarget.style.setProperty("--pointer-grid-y", "0px");
    event.currentTarget.style.setProperty("--pointer-platform-x", "0px");
    event.currentTarget.style.setProperty("--pointer-platform-y", "0px");
    event.currentTarget.style.setProperty("--pointer-near-x", "0px");
    event.currentTarget.style.setProperty("--pointer-near-y", "0px");
    event.currentTarget.style.setProperty("--pointer-light-x", "50%");
    event.currentTarget.style.setProperty("--pointer-light-y", "45%");
    event.currentTarget.style.setProperty("--pointer-shadow-x", "0px");
    event.currentTarget.style.setProperty("--pointer-shadow-y", "28px");
  };

  const toggleAdditionalSteps = () => {
    if (showAdditionalSteps && activeStep >= 4) setActiveStep(3);
    setShowAdditionalSteps((expanded) => !expanded);
  };

  const renderProcessStep = (
    step: (typeof processSteps)[number],
    index: number,
  ) => {
    const displayId = toArabicDigits(step.id);

    return (
      <section
        key={step.id}
        id={`process-step-${step.id}`}
        ref={(element) => {
          stepRefs.current[index] = element;
        }}
        className={`processStep ${index % 2 ? "processStep--reverse" : ""} ${
          activeStep === index ? "is-active" : ""
        }`}
        aria-labelledby={`process-step-title-${step.id}`}
        data-step={displayId}
      >
        <div
          className="processStep__artwork"
          onPointerMove={handlePointerMove}
          onPointerOut={(event) => {
            if (
              !(event.relatedTarget instanceof Node) ||
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              resetPointerTilt(event);
            }
          }}
        >
          <ProcessScene index={index} />
        </div>

        <div className="processStep__copy">
          <p className="processStep__eyebrow">
            <span>الخطوة</span>
            <span>{displayId}</span>
            <span className="processStep__rule" />
          </p>
          <h2 id={`process-step-title-${step.id}`}>{step.title}</h2>
          <p className="processStep__description">
            الإجراءات الأساسية: {step.actions}
          </p>
          <p className="processStep__description">
            المخرجات: {step.outputs}
          </p>
        </div>
      </section>
    );
  };

  return (
    <div className="requestProcessExperience">
      <section className="processHero" aria-labelledby="process-title">
        <Container className="processHero__inner">
          <div className="processHero__copy">
            <p className="processEyebrow">منهجية العمل</p>
            <h1 id="process-title">آلية طلب الخدمات وتنفيذها</h1>
            <p>
              تتبنى قوام المسار آلية منظمة لإدارة العلاقة مع العملاء، تقوم على
              وضوح الإجراءات والالتزامات والمخرجات منذ مرحلة طلب الخدمة وحتى
              إغلاق المشروع.
            </p>
            <a className="processHero__jump" href="#process-journey">
              ابدأ الرحلة
              <ArrowLeft aria-hidden="true" size={18} />
            </a>
          </div>

          <div className="processHero__visual" aria-hidden="true">
            <div className="processHero__ring processHero__ring--outer" />
            <div className="processHero__ring processHero__ring--inner" />
            <div className="processHero__axis" />
            <div className="processHero__monolith">
              <span>Q</span>
              <ArrowUpLeft size={25} />
            </div>
            <span className="processHero__orbitNode processHero__orbitNode--one">٠١</span>
            <span className="processHero__orbitNode processHero__orbitNode--two">٠٢</span>
            <span className="processHero__orbitNode processHero__orbitNode--three">٠٣</span>
            <span className="processHero__orbitNode processHero__orbitNode--four">٠٤</span>
            <span className="processHero__visualNote">من الطلب إلى التنفيذ</span>
          </div>
        </Container>
        <div className="processHero__footer" aria-hidden="true">
          <span>قوام المسار</span>
          <span>رحلة العميل</span>
        </div>
      </section>

      <nav
        className="processProgress"
        aria-label="التقدم في آلية طلب الخدمات وتنفيذها"
      >
        <Container className="processProgress__inner">
          <div className="processProgress__track" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
          <ol>
            {visibleSteps.map((step, index) => (
              <li key={step.id}>
                <a
                  href={`#process-step-${step.id}`}
                  aria-current={activeStep === index ? "step" : undefined}
                  aria-label={`الخطوة ${toArabicDigits(step.id)}: ${step.title}`}
                  className={activeStep === index ? "is-active" : ""}
                >
                  <span className="processProgress__number">
                    {toArabicDigits(step.id)}
                  </span>
                  <span className="processProgress__title">{step.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </nav>

      <section
        id="process-journey"
        className="processJourney"
        aria-label="مراحل آلية طلب الخدمات وتنفيذها"
        style={{ "--journey-progress-scale": `${progress / 100}` } as CSSProperties}
      >
        <Container>
          {processSteps.slice(0, 4).map(renderProcessStep)}
          <button
            type="button"
            className="processMoreToggle"
            aria-expanded={showAdditionalSteps}
            aria-controls="additional-process-steps"
            onClick={toggleAdditionalSteps}
          >
            <span>
              {showAdditionalSteps
                ? "إخفاء المراحل الأربع المتبقية"
                : "عرض المراحل الأربع المتبقية"}
            </span>
            <ChevronDown
              aria-hidden="true"
              size={20}
              className={showAdditionalSteps ? "is-expanded" : ""}
            />
          </button>
          <div
            id="additional-process-steps"
            className={`processAdditionalStages ${
              showAdditionalSteps ? "is-open" : ""
            }`}
            aria-hidden={!showAdditionalSteps}
            inert={!showAdditionalSteps}
          >
            <div className="processAdditionalStages__inner">
              {processSteps.slice(4).map((step, index) =>
                renderProcessStep(step, index + 4),
              )}
            </div>
          </div>
        </Container>
      </section>

      <section
        className="processEnd"
        aria-label="نهاية آلية طلب الخدمات وتنفيذها"
      >
        <Container className="processEnd__inner">
          <div>
            <p className="processEyebrow">آلية طلب الخدمات وتنفيذها</p>
            <h2>الإغلاق</h2>
          </div>
          <Link href="/services" className="processEnd__link">
            العودة إلى الخدمات
            <ArrowLeft aria-hidden="true" size={18} />
          </Link>
        </Container>
      </section>
    </div>
  );
}