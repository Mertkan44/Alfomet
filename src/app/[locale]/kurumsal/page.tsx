import { CheckCircle2 } from "lucide-react";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export default async function KurumsalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations();
  const { kurumsal } = getContent((await getLocale()) as Locale);

  return (
    <>
      <PageHeader eyebrow={t("nav.corporate")} title={t("pages.kurumsal.title")} />

      <section className="py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-3">
          <Reveal direction="left" className="flex flex-col gap-5 lg:col-span-2">
            {kurumsal.foundingStory.map((paragraph, i) => (
              <p key={i} className="text-sm leading-relaxed text-brand-gray-600">
                {paragraph}
              </p>
            ))}

            <h2 className="mt-4 text-xl font-extrabold text-brand-black">
              {t("pages.kurumsal.targetAudienceTitle")}
            </h2>
            <p className="text-sm leading-relaxed text-brand-gray-600">
              {kurumsal.targetAudience}
            </p>
          </Reveal>

          <Reveal direction="right" delay={150} className="flex flex-col gap-4">
            <h2 className="text-xl font-extrabold text-brand-black">
              {kurumsal.differentiatorsTitle}
            </h2>
            <ul className="flex flex-col gap-3">
              {kurumsal.differentiators.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-brand-gray-200 p-4 text-sm text-brand-gray-600"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-brand-red" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
