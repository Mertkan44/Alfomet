import { ShieldCheck } from "lucide-react";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";

export default async function KalitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations();
  const { kalite } = getContent((await getLocale()) as Locale);

  return (
    <>
      <PageHeader eyebrow={t("nav.quality")} title={t("pages.kalite.title")} />

      <section className="py-16 lg:py-20">
        <Container className="flex flex-col gap-12">
          <p className="max-w-3xl text-sm leading-relaxed text-brand-gray-600">
            {kalite.statement}
          </p>

          {/* Placeholder certificate badges — do not add real ISO/certificate
              logos here until the client supplies the actual certificates. */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center gap-2 border border-dashed border-brand-gray-300 p-8 text-brand-gray-400"
              >
                <ShieldCheck className="size-8" strokeWidth={1.5} />
                <span className="text-center text-xs">
                  {t("pages.kalite.certificatesNote")}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
