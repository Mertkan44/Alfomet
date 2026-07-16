import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export async function BottomBar({ locale }: { locale: Locale }) {
  const t = await getTranslations();
  const { contact } = getContent(locale);
  const year = new Date().getFullYear();

  const links = [
    { href: "/kurumsal", label: t("nav.corporate") },
    { href: "/urunler", label: t("nav.products") },
    { href: "/hizmetlerimiz", label: t("nav.services") },
    { href: "/iletisim", label: t("nav.contact") },
  ];

  return (
    <div className="flex flex-col items-start gap-8 py-8 lg:flex-row lg:items-center">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
        <Logo variant="dark" className="h-10 w-auto sm:h-12" />
        <p className="text-xs leading-relaxed text-white/50">
          © {year} {contact.companyName}
          <br />
          {t("footer.rights")}
        </p>
      </div>

      <nav className="flex flex-wrap gap-x-8 gap-y-2 lg:mx-auto">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-xs font-bold tracking-wide text-white/80 transition-colors hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* TODO(client): link to real social profiles once URLs are supplied */}
      <div className="flex gap-5 text-white/80">
        <LinkedInIcon className="size-5" />
        <InstagramIcon className="size-5" />
      </div>
    </div>
  );
}
