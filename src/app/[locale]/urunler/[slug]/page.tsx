import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, BadgeCheck } from "lucide-react";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { content as trContent } from "@/content/tr";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return trContent.urunler.products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations();
  const { urunler, kurumsal } = getContent((await getLocale()) as Locale);
  const product = urunler.products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const otherProducts = urunler.products.filter((p) => p.slug !== slug);

  return (
    <>
      <PageHeader eyebrow={t("nav.products")} title={product.title} />

      <section className="py-16 lg:py-20">
        <Container className="flex flex-col gap-10">
          <Link
            href="/urunler"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-red"
          >
            <ArrowLeft className="size-3.5" />
            {t("pages.urunler.backToList")}
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <Reveal direction="left" className="relative aspect-square w-full overflow-hidden bg-brand-gray-100">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal direction="right" delay={150} className="flex flex-col gap-8">
              <p className="text-sm leading-relaxed text-brand-gray-600">
                {product.description}
              </p>

              <div className="flex flex-col gap-4">
                <span className="text-sm font-bold tracking-wide text-brand-black">
                  {t("pages.urunler.featuresTitle")}
                </span>
                <ul className="flex flex-col gap-3">
                  {kurumsal.differentiators.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-brand-gray-600"
                    >
                      <BadgeCheck className="size-5 shrink-0 text-brand-red" strokeWidth={1.75} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 border border-brand-gray-200 bg-brand-gray-50 p-6">
                <span className="text-sm font-bold text-brand-black">
                  {t("pages.urunler.ctaTitle")}
                </span>
                <p className="text-sm text-brand-gray-600">
                  {t("pages.urunler.ctaText")}
                </p>
                <Button href="/iletisim" size="sm" className="self-start">
                  {t("cta.getQuote")}
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-brand-gray-200 bg-brand-gray-50 py-16 lg:py-20">
        <Container className="flex flex-col gap-10">
          <Reveal>
            <SectionHeading title={t("pages.urunler.otherProducts")} />
          </Reveal>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {otherProducts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 75}>
                <ProductCard
                  title={p.title}
                  slug={p.slug}
                  image={p.image}
                  viewDetailsLabel={t("cta.viewDetails")}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
