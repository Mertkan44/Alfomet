import { Calendar, MapPin, Tag, Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { StatItem } from "@/components/ui/StatItem";
import { Reveal } from "@/components/ui/Reveal";

export async function StatStrip() {
  const t = await getTranslations("stats");

  const stats = [
    { icon: Calendar, value: "2013", label: t("since") },
    { icon: Truck, value: "1000+", label: t("deliveries") },
    { icon: Tag, value: t("sectors"), label: t("sectorsLabel") },
    { icon: MapPin, value: t("coverage"), label: t("coverageLabel") },
  ];

  return (
    <section className="border-y border-brand-gray-200 bg-brand-gray-50">
      <Container className="grid grid-cols-1 gap-y-7 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 100}>
            <StatItem
              {...stat}
              className={index > 0 ? "lg:border-l lg:border-brand-gray-200" : ""}
            />
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
