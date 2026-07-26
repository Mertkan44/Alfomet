"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex items-center gap-1 text-[11px] font-bold">
      {routing.locales.map((loc, i) => (
        <span key={loc} className="flex items-center gap-1">
          {i > 0 && <span className="text-brand-gray-300">|</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: loc })}
            className={cn(
              "uppercase transition-colors duration-200 ease-[var(--ease-smooth)]",
              locale === loc
                ? "text-brand-black"
                : "text-brand-gray-400 hover:text-brand-red",
            )}
          >
            {loc}
          </button>
        </span>
      ))}
    </div>
  );
}
