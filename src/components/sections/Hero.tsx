import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function Hero() {
  const t = await getTranslations("hero");
  const tCta = await getTranslations("cta");

  return (
    <section className="overflow-hidden bg-white">
      <Container className="grid grid-cols-1 items-center gap-9 pb-12 pt-10 lg:min-h-[520px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-8 xl:min-h-[540px]">
        <div className="flex max-w-[540px] flex-col gap-5">
          <h1 className="text-[38px] font-extrabold leading-[1.08] text-brand-black sm:text-[54px] lg:text-[56px]">
            {t("title1")}
            <br />
            {t("title2")}
            <br />
            <span className="text-brand-red">{t("title3")}</span>
          </h1>
          <span className="h-1 w-[72px] bg-brand-red" />
          <p className="max-w-[500px] text-[15px] leading-7 text-brand-gray-600 sm:text-base">
            {t("description")}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="/iletisim">{tCta("getQuote")}</Button>
            <Button href="/urunler" variant="secondary">
              {tCta("viewProducts")}
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[600px] lg:ml-0 lg:mr-[-8px] xl:max-w-[620px]">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 z-0 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gray-50 lg:hidden"
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 z-0 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-transparent border-r-brand-red border-t-brand-black lg:left-auto lg:right-1 lg:w-[62%] lg:translate-x-0 xl:-right-2"
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 z-0 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-transparent border-b-brand-red lg:left-auto lg:right-1 lg:w-[62%] lg:translate-x-0 xl:-right-2"
          />
          <div className="relative z-10 aspect-[1.5] w-full overflow-visible sm:aspect-[1.62] lg:aspect-[1.42] xl:aspect-[1.5]">
            <div
              aria-hidden
              className="absolute bottom-[5%] left-[14%] z-0 h-[10%] w-[66%] rounded-full bg-black/20 blur-xl sm:bottom-[7%] lg:bottom-[4%]"
            />
            <Image
              src="/images/hero/aluminum-coil-cutout.png"
              alt={t("imagePlaceholder")}
              fill
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 48vw, 92vw"
              priority
              unoptimized
              className="relative z-10 object-contain object-center drop-shadow-[0_28px_24px_rgba(0,0,0,0.16)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
