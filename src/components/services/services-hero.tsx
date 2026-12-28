import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { companyInfo } from "@/content";

export function ServicesHero() {
  return (
    <section
      className="servicesPageHero"
      aria-labelledby="services-page-title"
    >
      <Container className="servicesPageHero__inner">
        <div className="servicesPageHero__copy">
          <span className="servicesPageHero__tag">خدماتنا</span>
          <h1 id="services-page-title">خدمات قوام المسار</h1>
          <p className="servicesPageHero__description">
            {companyInfo.natureOfBusiness}
          </p>
          <a className="servicesPageHero__explore" href="#main-services">
            استكشف التخصصات
            <ArrowDown aria-hidden="true" size={17} />
          </a>
        </div>
      </Container>
    </section>
  );
}
