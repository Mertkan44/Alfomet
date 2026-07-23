import { Package, Ruler, Truck } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";

const iconByIndex: LucideIcon[] = [Ruler, Package, Truck];

export async function ServicesSection() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const { hizmetler } = getContent(locale);

  let iconIndex = 0;

  return (
    <section className="bg-brand-gray-50 py-16 lg:py-20">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <SectionHeading
            eyebrow={t("sectionEyebrow.services")}
            description={hizmetler.intro}
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {hizmetler.services.map((service, i) =>
            service.variant === "photo" ? (
              <Reveal key={service.title} delay={i * 75}>
                <ServiceCard
                  variant="photo"
                  title={service.title}
                  description={service.description}
                  image={service.image}
                />
              </Reveal>
            ) : (
              <Reveal key={service.title} delay={i * 75}>
                <ServiceCard
                  variant="icon"
                  title={service.title}
                  description={service.description}
                  icon={iconByIndex[iconIndex++] ?? Ruler}
                />
              </Reveal>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
