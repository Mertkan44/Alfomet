import Image from "next/image";
import { BadgeCheck, Headphones, ShieldCheck, Tag, Timer } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { AdvantageItem } from "@/components/ui/AdvantageItem";
import { Reveal } from "@/components/ui/Reveal";

const icons: LucideIcon[] = [Timer, BadgeCheck, Tag, Headphones, ShieldCheck];

export async function WhyAlfomet() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("whyAlfomet");
  const { home } = getContent(locale);

  return (
    <section className="relative overflow-hidden bg-brand-black py-16 lg:py-20">
      <Image
        src="/images/backgrounds/why-alfomet.jpg"
        alt=""
        fill
        aria-hidden
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/95 to-brand-black/70" />
      <Container className="relative flex flex-col gap-12">
        <Reveal className="flex flex-col gap-2">
          <span className="text-sm font-bold tracking-widest text-brand-red">
            {t("eyebrow")}
          </span>
          <h2 className="max-w-md text-3xl font-extrabold text-white sm:text-4xl">
            {t("title")}
          </h2>
          <span className="mt-2 h-1 w-16 bg-brand-red" />
        </Reveal>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-8 lg:grid-cols-5">
          {home.whyAlfometAdvantages.map((advantage, i) => {
            const isOrphan =
              i === home.whyAlfometAdvantages.length - 1 &&
              home.whyAlfometAdvantages.length % 2 !== 0;

            return (
              <Reveal
                key={advantage.title}
                delay={i * 100}
                className={
                  isOrphan
                    ? "col-span-2 mx-auto w-full max-w-[180px] sm:col-span-1 sm:max-w-none"
                    : ""
                }
              >
                <AdvantageItem
                  icon={icons[i] ?? ShieldCheck}
                  title={advantage.title}
                  description={advantage.description}
                />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
