import { getTranslations, getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export async function ProductsSection() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const { urunler } = getContent(locale);

  return (
    <section className="py-16 lg:py-20">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <SectionHeading
            eyebrow={t("sectionEyebrow.products")}
            description={urunler.intro}
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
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
        </div>
      </Container>
    </section>
  );
}
