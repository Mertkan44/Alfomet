import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export default async function UrunlerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations();
  const { urunler } = getContent((await getLocale()) as Locale);

  return (
    <>
      <PageHeader
        eyebrow={t("nav.products")}
        title={t("pages.urunler.title")}
        description={urunler.intro}
      />

      <section className="py-16 lg:py-20">
        <Container className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {urunler.products.map((product, i) => (
            <Reveal key={product.slug} delay={(i % 6) * 75}>
              <ProductCard
                title={product.title}
                slug={product.slug}
                image={product.image}
                viewDetailsLabel={t("cta.viewDetails")}
              />
            </Reveal>
          ))}
        </Container>
      </section>
    </>
  );
}
