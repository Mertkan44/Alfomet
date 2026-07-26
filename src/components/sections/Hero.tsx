import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function Hero() {
  const t = await getTranslations("hero");
  const tCta = await getTranslations("cta");

  return (
    <section className="relative overflow-hidden bg-brand-black">
      <Image
        src="/images/hero/aluminum-coil-header.png"
        alt={t("imagePlaceholder")}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/20" />

      <Container className="relative z-10 flex min-h-[420px] flex-col justify-center gap-5 py-16 sm:min-h-[480px] lg:min-h-[560px] lg:py-24">
        <h1 className="max-w-[600px] text-[38px] font-extrabold leading-[1.08] text-white sm:text-[54px] lg:text-[56px]">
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
  );
}
