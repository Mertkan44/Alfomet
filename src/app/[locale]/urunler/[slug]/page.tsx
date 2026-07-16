import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { content as trContent } from "@/content/tr";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/sections/PageHeader";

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
  const { urunler } = getContent((await getLocale()) as Locale);
  const product = urunler.products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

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
            <div className="relative aspect-square w-full overflow-hidden bg-brand-gray-100">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="text-sm leading-relaxed text-brand-gray-600">
              {product.description}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
