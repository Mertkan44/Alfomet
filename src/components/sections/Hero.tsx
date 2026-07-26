import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function Hero() {
  const t = await getTranslations("hero");
  const tCta = await getTranslations("cta");

  return (
    <>
      {/* Mobile / tablet: full-bleed banner */}
      <section className="relative overflow-hidden bg-brand-black lg:hidden">
        <Image
          src="/images/hero/aluminum-coil-header.png"
          alt={t("imagePlaceholder")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/20" />

        <Container className="relative z-10 flex min-h-[420px] flex-col justify-center gap-5 py-16 sm:min-h-[480px]">
          <h1 className="max-w-[600px] text-[38px] font-extrabold leading-[1.08] text-white sm:text-[54px]">
            {t("title1")}
            <br />
            {t("title2")}
            <br />
            <span className="text-brand-red">{t("title3")}</span>
          </h1>
          <span className="h-1 w-[72px] bg-brand-red" />
          <p className="max-w-[500px] text-[15px] leading-7 text-white/80 sm:text-base">
            {t("description")}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="/iletisim">{tCta("getQuote")}</Button>
            <Button
              href="/urunler"
              variant="secondary"
              className="border-white text-white hover:bg-white hover:text-brand-black"
            >
              {tCta("viewProducts")}
            </Button>
          </div>
        </Container>
      </section>

      {/* Desktop: original split layout */}
      <section className="hidden overflow-hidden bg-white lg:block">
        <Container className="grid min-h-[520px] grid-cols-[0.9fr_1.1fr] items-center gap-8 py-8 xl:min-h-[540px]">
          <div className="flex max-w-[540px] flex-col gap-5">
            <h1 className="text-[56px] font-extrabold leading-[1.08] text-brand-black">
              {t("title1")}
              <br />
              {t("title2")}
              <br />
              <span className="text-brand-red">{t("title3")}</span>
            </h1>
            <span className="h-1 w-[72px] bg-brand-red" />
            <p className="max-w-[500px] text-base leading-7 text-brand-gray-600">
              {t("description")}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/iletisim">{tCta("getQuote")}</Button>
              <Button href="/urunler" variant="secondary">
                {tCta("viewProducts")}
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[600px] ml-0 mr-[-8px] xl:max-w-[620px]">
            <div
              aria-hidden
              className="absolute right-1 top-1/2 z-0 aspect-square w-[62%] -translate-y-1/2 rounded-full border-[3px] border-transparent border-r-brand-red border-t-brand-black xl:-right-2"
            />
            <div
              aria-hidden
              className="absolute right-1 top-1/2 z-0 aspect-square w-[62%] -translate-y-1/2 rounded-full border-[3px] border-transparent border-b-brand-red xl:-right-2"
            />
            <div className="relative z-10 aspect-[1.42] w-full overflow-visible xl:aspect-[1.5]">
              <div
                aria-hidden
                className="absolute bottom-[4%] left-[14%] z-0 h-[10%] w-[66%] rounded-full bg-black/20 blur-xl"
              />
              <Image
                src="/images/hero/aluminum-coil-cutout.png"
                alt={t("imagePlaceholder")}
                fill
                sizes="620px"
                priority
                unoptimized
                className="relative z-10 object-contain object-center drop-shadow-[0_28px_24px_rgba(0,0,0,0.16)]"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
