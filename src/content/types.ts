export interface KurumsalContent {
  foundingStory: string[];
  targetAudience: string;
  differentiatorsTitle: string;
  differentiators: string[];
}

export interface Product {
  slug: string;
  title: string;
  description: string;
  image: string;
}

export interface UrunlerContent {
  intro: string;
  products: Product[];
}

export type Service =
  | { variant: "photo"; title: string; description: string; image: string }
  | { variant: "icon"; title: string; description: string };

export interface HizmetlerContent {
  intro: string;
  services: Service[];
}

export interface SektorlerContent {
  intro: string;
  sectors: string[];
  coverage: string;
}

export interface KaliteContent {
  statement: string;
}

export interface Advantage {
  title: string;
  description: string;
}

export interface HomeContent {
  whyAlfometAdvantages: Advantage[];
}

export interface ContactContent {
  phone: string;
  phoneHref: string;
  email: string;
  email2?: string;
  address: string[];
  whatsapp: string;
  whatsappHref: string;
  companyName: string;
  mapUrl: string;
}

export interface SiteContent {
  kurumsal: KurumsalContent;
  urunler: UrunlerContent;
  hizmetler: HizmetlerContent;
  sektorler: SektorlerContent;
  kalite: KaliteContent;
  home: HomeContent;
  contact: ContactContent;
}
