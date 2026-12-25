import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

const requestProcessPreviewSteps = [
  { number: "٠١", title: "استقبال الطلب" },
  { number: "٠٢", title: "الاجتماع الاستكشافي" },
  { number: "٠٣", title: "دراسة الطلب" },
  { number: "٠٤", title: "تقديم العرض" },
  { number: "٠٥", title: "التعاقد" },
  { number: "٠٦", title: "التنفيذ" },
  { number: "٠٧", title: "المتابعة والتقييم" },
  { number: "٠٨", title: "الإغلاق" },
];

export function RequestProcessPreview() {
  return (
    <section
      className="requestProcessPreview"
      aria-labelledby="request-process-preview-title"
    >
      <Container className="requestProcessPreviewInner">
        <div className="requestProcessPreviewHeading">
          <p className="requestProcessPreviewEyebrow">وضوح من البداية</p>
          <h2 id="request-process-preview-title">آلية طلب الخدمات</h2>
        </div>

        <div className="requestProcessPreviewCopy">
          <p className="requestProcessPreviewDescription">
            نتبع آلية عمل واضحة ومنظمة تبدأ بفهم احتياجاتك، وتنتهي بانطلاق تنفيذ
            الخدمة وفق خطة متفق عليها.
          </p>
          <Link className="requestProcessPreviewLink" href="/services/request-process">
            اكتشف آلية العمل
            <ArrowLeft aria-hidden="true" size={18} />
          </Link>
        </div>

        <div className="requestProcessPreviewVisual" aria-hidden="true">
          <div className="requestProcessPreviewVisualHeader">
            <span className="requestProcessPreviewVisualLabel">رحلة العميل</span>
            <span className="requestProcessPreviewVisualCount">٨ مراحل</span>
          </div>

          <ol className="requestProcessPreviewSteps">
            {requestProcessPreviewSteps.map((step) => (
              <li className="requestProcessPreviewStep" key={step.number}>
                <span className="requestProcessPreviewStepNumber">
                  {step.number}
                </span>
                <span className="requestProcessPreviewStepTitle">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>

          <div className="requestProcessPreviewVisualFooter">
            <span className="requestProcessPreviewVisualRule" />
            <span>من استقبال الطلب إلى إغلاق المشروع</span>
          </div>
        </div>
      </Container>
    </section>
  );
}