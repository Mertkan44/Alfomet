import { Factory } from "lucide-react";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { IconBadge } from "@/components/ui/IconBadge";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export default async function SektorlerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations();
  const { sektorler } = getContent((await getLocale()) as Locale);

  return (
    <>
      <PageHeader
        eyebrow={t("nav.sectors")}
        title={t("pages.sektorler.title")}
        description={sektorler.intro}
      />

      <section className="py-16 lg:py-20">
        <Container className="flex flex-col gap-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sektorler.sectors.map((sector, i) => (
              <Reveal key={sector} delay={i * 75}>
                <div className="flex items-center gap-4 border border-brand-gray-200 p-5">
                  <IconBadge icon={Factory} />
                  <span className="text-sm font-bold text-brand-black">
                    {sector}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="border-t border-brand-gray-200 pt-8 text-sm text-brand-gray-600">
              {sektorler.coverage}
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
