import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="py-24">
      <Container className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-extrabold text-brand-black">
          {t("title")}
        </h1>
        <p className="text-sm text-brand-gray-600">{t("description")}</p>
        <Button href="/" showArrow={false} className="mt-2">
          {t("backHome")}
        </Button>
      </Container>
    </section>
  );
}
