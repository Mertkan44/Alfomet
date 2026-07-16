import type { Locale } from "@/i18n/routing";
import { content as tr } from "./tr";
import { content as en } from "./en";
import type { SiteContent } from "./types";

const contentByLocale: Record<Locale, SiteContent> = { tr, en };

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}

export type { SiteContent, Product, Service, Advantage } from "./types";
