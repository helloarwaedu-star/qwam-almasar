import {
  Building2,
  ChartNoAxesCombined,
  ClipboardList,
  Crown,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Landmark,
  Lightbulb,
  Store,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { ImageDisclosure } from "@/components/home/image-disclosure";

const sectors: { title: string; Icon: LucideIcon }[] = [
  { title: "القطاع الحكومي والمؤسسات العامة", Icon: Landmark },
  { title: "القطاع الخاص", Icon: Building2 },
  { title: "قطاع التعليم والتدريب", Icon: GraduationCap },
  { title: "القطاع الصحي", Icon: HeartPulse },
  { title: "القطاع غير الربحي", Icon: HandHeart },
  { title: "المنشآت الصغيرة والمتوسطة ورواد الأعمال", Icon: Store },
];

const audiences: { title: string; Icon: LucideIcon }[] = [
  { title: "القيادات العليا والتنفيذية", Icon: Crown },
  { title: "مدراء الإدارات ورؤساء الأقسام", Icon: Building2 },
  { title: "المشرفون والمتخصصون", Icon: UserRound },
  {
    title: "العاملون في الموارد البشرية والتخطيط والجودة وإدارة المشاريع",
    Icon: ClipboardList,
  },
  { title: "الموظفون والمهنيون", Icon: Users },
  { title: "رواد الأعمال", Icon: Lightbulb },
  { title: "فرق التطوير والتحول المؤسسي", Icon: ChartNoAxesCombined },
];

function formatArabicNumber(value: number) {
  return new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(value);
}

export function SectorsAndAudiences() {
  return (
    <section
      aria-labelledby="sectors-and-audiences-heading"
      className="bg-off-white py-16 sm:py-24"
    >
      <Container>
        <ScrollReveal
          variant="fade"
          className="mb-9 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm font-bold tracking-wide text-navy">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              حلول تراعي تنوع القطاعات
            </p>
            <h2
              id="sectors-and-audiences-heading"
              className="text-[30px] font-bold leading-tight text-navy sm:text-[40px] lg:text-[48px]"
            >
              القطاعات والفئات المستهدفة
            </h2>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:max-w-[610px] lg:gap-8">
            <p className="max-w-md text-base leading-8 text-gray sm:text-lg">
              نراعي اختلاف احتياجات الجهات، ونصمم نطاق العمل بما يلائم طبيعة
              القطاع والفئة المستهدفة
            </p>
            <div className="flex shrink-0 items-center gap-5 border-s border-navy/15 ps-5">
              <div>
                <span className="block text-2xl font-bold leading-none text-navy">
                  {formatArabicNumber(sectors.length).padStart(2, "٠")}
                </span>
                <span className="mt-2 block text-xs font-medium text-gray">
                  قطاعات
                </span>
              </div>
              <span aria-hidden="true" className="h-9 w-px bg-navy/10" />
              <div>
                <span className="block text-2xl font-bold leading-none text-navy">
                  {formatArabicNumber(audiences.length).padStart(2, "٠")}
                </span>
                <span className="mt-2 block text-xs font-medium text-gray">
                  فئات
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          variant="fade"
          delayMs={80}
          className="grid gap-6 lg:grid-cols-2 lg:gap-8"
        >
          <ImageDisclosure
            id="target-sectors"
            title="القطاعات المستهدفة"
            eyebrow="مجالات الاستشارات"
            description="حلول تراعي طبيعة كل قطاع وتدعم أولوياته المؤسسية."
            imageSrc="/images/home/saudi-sectors.jpeg"
            imageAlt="مشهد عمراني لمؤسسات ومبانٍ حديثة في مدينة الرياض"
            count={`${formatArabicNumber(sectors.length).padStart(2, "٠")} قطاعات`}
          >
            <ul className="grid gap-3 sm:grid-cols-2">
              {sectors.map(({ title, Icon }, index) => (
                <li key={title}>
                  <article className="group flex min-h-[84px] items-center gap-4 rounded-lg border border-navy/10 bg-white p-4 transition-[border-color,background-color,box-shadow] duration-300 hover:border-turquoise/45 hover:bg-off-white hover:shadow-[0_8px_20px_rgba(10,51,87,0.08)] motion-reduce:transition-none">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-navy/10 bg-off-white text-navy transition-[border-color,background-color,color] duration-300 group-hover:border-turquoise/30 group-hover:bg-turquoise/10 group-hover:text-dark-navy motion-reduce:transition-none">
                      <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0 flex-1 text-base font-semibold leading-7 text-navy">
                      {title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs font-bold tracking-widest text-gold"
                    >
                      {formatArabicNumber(index + 1).padStart(2, "٠")}
                    </span>
                  </article>
                </li>
              ))}
            </ul>
          </ImageDisclosure>

          <ImageDisclosure
            id="target-audiences"
            title="الفئات المستهدفة"
            eyebrow="فئات مستهدفة لدعم التطوير المؤسسي"
            description="من القيادات التنفيذية إلى المتخصصين ورواد الأعمال وفرق التطوير."
            imageSrc="/images/home/saudi-target-audiences.jpeg"
            imageAlt="قيادات ومهنيون يناقشون خطة عمل في اجتماع"
            count={`${formatArabicNumber(audiences.length).padStart(2, "٠")} فئات`}
          >
            <ul className="grid gap-3 sm:grid-cols-2">
              {audiences.map(({ title, Icon }, index) => (
                <li key={title}>
                  <article className="group flex min-h-[84px] items-center gap-4 rounded-lg border border-navy/10 bg-white p-4 transition-[border-color,background-color,box-shadow] duration-300 hover:border-turquoise/45 hover:bg-off-white hover:shadow-[0_8px_20px_rgba(10,51,87,0.08)] motion-reduce:transition-none">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-navy/10 bg-off-white text-navy transition-[border-color,background-color,color] duration-300 group-hover:border-turquoise/30 group-hover:bg-turquoise/10 group-hover:text-dark-navy motion-reduce:transition-none">
                      <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0 flex-1 text-base font-semibold leading-7 text-navy">
                      {title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs font-bold tracking-widest text-gold"
                    >
                      {formatArabicNumber(index + 1).padStart(2, "٠")}
                    </span>
                  </article>
                </li>
              ))}
            </ul>
          </ImageDisclosure>
        </ScrollReveal>
      </Container>
    </section>
  );
}
