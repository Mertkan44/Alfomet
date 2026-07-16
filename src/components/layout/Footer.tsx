import { getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { ContactBlock } from "./ContactBlock";
import { BottomBar } from "./BottomBar";

export async function Footer() {
  const locale = (await getLocale()) as Locale;

  return (
    <footer className="mt-auto bg-brand-black">
      <div className="bg-white">
        <Container>
          <ContactBlock locale={locale} />
        </Container>
      </div>
      <Container>
        <BottomBar locale={locale} />
      </Container>
    </footer>
  );
}
