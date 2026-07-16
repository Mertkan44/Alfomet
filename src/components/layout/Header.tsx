import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { Nav, type NavItem } from "./Nav";
import { MobileNav } from "./MobileNav";
import { LocaleSwitcher } from "./LocaleSwitcher";

export async function Header() {
  const t = await getTranslations();

  const items: NavItem[] = [
    { href: "/", label: t("nav.home") },
    { href: "/kurumsal", label: t("nav.corporate") },
    { href: "/urunler", label: t("nav.products") },
    { href: "/hizmetlerimiz", label: t("nav.services") },
    { href: "/sektorler", label: t("nav.sectors") },
    { href: "/kalite", label: t("nav.quality") },
    { href: "/iletisim", label: t("nav.contact") },
  ];

  return (
    <header className="relative z-30 bg-white">
      <Container className="flex h-[74px] items-center justify-between gap-5 lg:h-[82px]">
        <div className="flex min-w-0 items-center gap-10 xl:gap-14">
          <Link href="/" className="shrink-0">
            <Logo className="h-auto w-[142px] sm:w-[156px] lg:w-[172px] xl:w-[184px]" />
          </Link>

          <Nav items={items} />
        </div>

        <div className="flex items-center gap-4 lg:gap-5">
          <LocaleSwitcher />
          <div className="hidden sm:block">
            <Button href="/iletisim" size="sm" className="h-10 px-6 text-[12px]">
              {t("cta.getQuote")}
            </Button>
          </div>
          <MobileNav items={items} />
        </div>
      </Container>
    </header>
  );
}
