import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Button } from "@/components/ui/Button";

export async function ContactBlock({ locale }: { locale: Locale }) {
  const t = await getTranslations();
  const { contact } = getContent(locale);

  return (
    <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-extrabold tracking-wide text-brand-black">
          {t("footer.getQuoteTitle")}
        </h3>
        <p className="text-sm text-brand-gray-600">
          {t("footer.getQuoteText")}
        </p>
        <Button href="/iletisim" variant="secondary" size="sm" className="self-start">
          {t("cta.quoteForm")}
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-extrabold tracking-wide text-brand-black">
          {t("footer.contactTitle")}
        </h3>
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
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-extrabold tracking-wide text-brand-black">
          {t("footer.reachUsTitle")}
        </h3>
        <a
          href={`https://wa.me/${contact.whatsappHref}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-sm text-brand-gray-600 hover:text-brand-red"
        >
          <MessageCircle className="size-4 shrink-0 text-brand-red" />
          <span>
            {t("footer.whatsapp")}
            <br />
            {contact.whatsapp}
          </span>
        </a>
        <Button
          href={contact.mapUrl}
          external
          variant="secondary"
          size="sm"
          showArrow={false}
          className="self-start"
        >
          {t("cta.showOnMap")}
        </Button>
      </div>
    </div>
  );
}
