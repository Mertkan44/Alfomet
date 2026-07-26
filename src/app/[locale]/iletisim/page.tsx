import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export default async function IletisimPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations();
  const { contact } = getContent((await getLocale()) as Locale);

  return (
    <>
      <PageHeader eyebrow={t("nav.contact")} title={t("pages.iletisim.title")} />

      <section className="py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-5">
          <Reveal direction="left" className="flex flex-col gap-6 lg:col-span-2">
            <h2 className="text-xl font-extrabold text-brand-black">
              {t("footer.contactTitle")}
            </h2>
            <a
              href={`tel:${contact.phoneHref}`}
              className="flex items-center gap-3 text-sm text-brand-gray-600 hover:text-brand-red"
            >
              <Phone className="size-4 shrink-0 text-brand-red" />
              {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-3 text-sm text-brand-gray-600 hover:text-brand-red"
            >
              <Mail className="size-4 shrink-0 text-brand-red" />
              {contact.email}
            </a>
            {contact.email2 && (
              <a
                href={`mailto:${contact.email2}`}
                className="flex items-center gap-3 text-sm text-brand-gray-600 hover:text-brand-red"
              >
                <Mail className="size-4 shrink-0 text-brand-red" />
                {contact.email2}
              </a>
            )}
            <div className="flex items-start gap-3 text-sm text-brand-gray-600">
              <MapPin className="size-4 shrink-0 text-brand-red" />
              <span>{contact.address.join(" ")}</span>
            </div>
            <a
              href={`https://wa.me/${contact.whatsappHref}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-brand-gray-600 hover:text-brand-red"
            >
              <MessageCircle className="size-4 shrink-0 text-brand-red" />
              {t("footer.whatsapp")}: {contact.whatsapp}
            </a>
          </Reveal>

          <Reveal direction="right" delay={150} className="flex flex-col gap-6 lg:col-span-3">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl font-extrabold text-brand-black">
                {t("pages.iletisim.formTitle")}
              </h2>
              <p className="text-sm text-brand-gray-600">
                {t("pages.iletisim.formSubtitle")}
              </p>
            </div>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
