import { Package, Ruler, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

const iconByIndex: LucideIcon[] = [Ruler, Package, Truck];

export default async function HizmetlerimizPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations();
  const { hizmetler } = getContent((await getLocale()) as Locale);

  let iconIndex = 0;

  return (
    <>
      <PageHeader
        eyebrow={t("nav.services")}
        title={t("pages.hizmetler.title")}
        description={hizmetler.intro}
      />

      <section className="py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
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
        </Container>
      </section>
    </>
  );
}
