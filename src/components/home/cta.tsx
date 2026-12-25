import { BrandCTA } from "@/components/ui/brand-cta";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { companyInfo, homeGoals } from "@/content";

export function CTA() {
  return (
    <BrandCTA
      id="contact-cta-title"
      eyebrow="الخطوة التالية تبدأ بحوار"
      title="جاهزون لبدء رحلة التميز المؤسسي؟"
      description="تواصل معنا لنتعرف على كيفية دعم منظمتك في تحقيق أهدافها الاستراتيجية."
    >
      <div className="mt-8 grid gap-8 rounded-2xl border border-navy/10 bg-white p-5 shadow-[0_8px_28px_rgba(10,51,87,0.05)] sm:p-8 lg:mt-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-10">
        <ScrollReveal>
          <h3 className="text-xl font-bold text-navy sm:text-2xl">
            مجالات نعمل على دعمها معكم
          </h3>
        </ScrollReveal>
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {homeGoals.map((goal, index) => (
            <ScrollReveal key={goal} delayMs={(index % 2) * 80}>
              <p className="flex items-start gap-3 text-sm leading-7 text-gray sm:text-base">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-gold" />
                {goal}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-2 px-1 text-center text-xs text-gray sm:flex-row sm:items-center sm:justify-between sm:text-start">
        <p>{companyInfo.name}</p>
        <p>
          {companyInfo.founder}، {companyInfo.founderTitle}
        </p>
      </div>
    </BrandCTA>
  );
}
