import type { SiteContent } from "../types";

export const content: SiteContent = {
  kurumsal: {
    foundingStory: [
      "Alfomet Alüminyum, 2013 yılında Hüseyin Eroğlu tarafından alüminyum sektöründeki tedarik ihtiyacını karşılamak amacıyla kurulmuştur. Faaliyetlerine alüminyum külçe tedariği ile başlayan firmamız, sektördeki değişen ihtiyaçları ve müşteri taleplerini yakından takip ederek kısa sürede yassı mamul ürün grubuna yönelmiştir.",
      "Kurulduğu günden bu yana güvenilir tedarik anlayışı, kaliteli ürün ve müşteri memnuniyeti odaklı hizmet yaklaşımıyla faaliyetlerini sürdüren Alfomet Alüminyum, farklı sektörlerde faaliyet gösteren iş ortaklarına ihtiyaçlarına uygun çözümler sunmaktadır.",
      "Bugün sahip olduğumuz güçlü tedarik ağı, esnek hizmet anlayışı ve sektörel tecrübemiz sayesinde müşterilerimizin güvenilir çözüm ortağı olmaya devam ediyor; değişen pazar koşullarına uyum sağlayarak sürdürülebilir büyümemizi kararlılıkla sürdürüyoruz.",
    ],
    targetAudience:
      "Alfomet Alüminyum olarak başta sanayi kuruluşları olmak üzere; ambalaj, gıda, soğutma sistemleri, HVAC, beyaz eşya, otomotiv, kablo ve çeşitli üretim sektörlerinde faaliyet gösteren firmalara çözüm ortağı olarak hizmet veriyoruz. Küçük ve orta ölçekli işletmelerden büyük sanayi kuruluşlarına kadar geniş bir müşteri portföyüyle çalışıyor, yurt içi ve yurt dışındaki firmalara ihtiyaçlarına uygun alüminyum çözümleri sunuyoruz.",
    differentiatorsTitle: "Bizi Farklı Kılan",
    differentiators: [
      "İhtiyaca özel üretim/tedarik",
      "Hızlı termin",
      "Güvenilir tedarik ağı",
      "Kaliteli üreticilerle çalışma",
      "Esnek sipariş yönetimi",
    ],
  },
  urunler: {
    intro:
      "En güçlü ürün grubumuzu alüminyum folyo ve alüminyum rulo ürünleri oluşturmaktadır. Müşteri taleplerine göre özel ölçülerde tedarik sağlayarak farklı sektörlerin ihtiyaçlarına hızlı ve güvenilir çözümler sunuyoruz.",
    products: [
      {
        slug: "aluminyum-rulo",
        title: "Alüminyum Rulo",
        description:
          "Müşteri taleplerine göre özel ölçülerde tedarik edilen, farklı sektörlerin ihtiyaçlarına uygun alüminyum rulo ürünleri.",
        image: "/images/products/aluminyum-rulo.jpg",
      },
      {
        slug: "aluminyum-folyo",
        title: "Alüminyum Folyo",
        description:
          "En güçlü ürün gruplarımızdan biri olan alüminyum folyo, geniş bir kullanım alanına hızlı ve güvenilir tedarik ile sunulur.",
        image: "/images/products/aluminyum-folyo.jpg",
      },
      {
        slug: "aluminyum-levha",
        title: "Alüminyum Levha",
        description:
          "Sanayi kuruluşlarının ihtiyaç duyduğu ölçü ve kalitede alüminyum levha tedariği.",
        image: "/images/products/aluminyum-levha.jpg",
      },
      {
        slug: "gold-folyo",
        title: "Gold Folyo",
        description:
          "Farklı sektörlerin özel taleplerine uygun gold folyo ürün tedariği.",
        image: "/images/products/gold-folyo.jpg",
      },
      {
        slug: "laminasyonlu-urunler",
        title: "Laminasyonlu Ürünler",
        description:
          "İhtiyaca özel laminasyonlu alüminyum ürün çözümleri.",
        image: "/images/products/laminasyonlu-urunler.jpg",
      },
      {
        slug: "istege-ozel-tedarik",
        title: "İsteğe Özel Tedarik",
        description:
          "Standart dışı taleplerde de esnek sipariş yönetimiyle özel tedarik çözümleri sunuyoruz.",
        image: "/images/products/istege-ozel-tedarik.jpg",
      },
    ],
  },
  hizmetler: {
    intro:
      "Tedarik sürecinin her aşamasında müşterilerimizin yanında olarak, ihtiyaca özel dilme, laklama, kesim, paketleme ve sevkiyat hizmetleri sunuyoruz.",
    services: [
      {
        variant: "photo",
        title: "Fason Dilme",
        description: "İstenen ölçülerde folyo dilme hizmeti sunuyoruz.",
        image: "/images/services/fason-dilme.jpg",
      },
      {
        variant: "photo",
        title: "Fason Laklama",
        description:
          "Farklı kalınlık ve renklerde laklama hizmeti sağlıyoruz.",
        image: "/images/services/fason-laklama.jpg",
      },
      {
        variant: "photo",
        title: "Özel Ölçü Kesim",
        description:
          "Talebinize uygun boy kesim hizmeti gerçekleştiriyoruz.",
        image: "/images/services/ozel-olcu-kesim.jpg",
      },
      {
        variant: "photo",
        title: "Paketleme",
        description:
          "Ürünlerinizi güvenli ve özenli şekilde paketliyoruz.",
        image: "/images/services/paketleme.jpg",
      },
      {
        variant: "photo",
        title: "Sevkiyat",
        description: "Zamanında ve güvenli teslimat sağlıyoruz.",
        image: "/images/services/sevkiyat.jpg",
      },
    ],
  },
  sektorler: {
    intro:
      "Alfomet Alüminyum olarak başta sanayi kuruluşları olmak üzere farklı sektörlerde faaliyet gösteren iş ortaklarımıza ihtiyaçlarına uygun alüminyum çözümleri sunuyoruz.",
    sectors: [
      "Soğutma Sistemleri (HVAC)",
      "Ambalaj",
      "Gıda",
      "Kozmetik",
      "Beyaz Eşya",
      "Endüstriyel Üretim",
    ],
    coverage:
      "Türkiye genelinde faaliyet gösteren birçok sanayi kuruluşuna çözüm ortağı olarak hizmet vermekteyiz.",
  },
  kalite: {
    statement:
      "Alfomet Alüminyum olarak tedarik ettiğimiz tüm ürünler, ilgili ulusal ve uluslararası kalite standartlarına uygun olarak üretilmekte olup gerekli kalite belgelerine ve sertifikalara sahiptir. Çalıştığımız üreticiler, sektörün gerektirdiği kalite yönetim sistemleri ve teknik standartlar kapsamında üretim gerçekleştirmektedir.",
  },
  home: {
    whyAlfometAdvantages: [
      { title: "Hızlı Termin", description: "Zamanında teslimat" },
      {
        title: "Kaliteli Ürünler",
        description: "Yüksek kalite standartlarında ürünler",
      },
      {
        title: "Rekabetçi Fiyatlar",
        description: "Uygun ve rekabetçi fiyat avantajı",
      },
      {
        title: "Teknik Destek",
        description: "Uzman ekibimizle yanınızdayız",
      },
      {
        title: "Güvenilir Tedarik",
        description: "Güçlü tedarik ağı ile sürekli stok ve tedarik",
      },
    ],
  },
  contact: {
    phone: "+90 (212) 549 84 34",
    phoneHref: "+902125498434",
    email: "info@alfomet.com.tr",
    email2: "demir@alfomet.com.tr",
    address: [
      "İkitelli OSB Mah. Esot San. Sit.",
      "D Blok Başakşehir, İstanbul",
    ],
    whatsapp: "+90 530 123 22 12",
    whatsappHref: "905301232212",
    companyName: "Alfomet Alüminyum San. ve Tic. Ltd. Şti.",
    mapUrl: "https://maps.google.com/?q=Ikitelli+OSB+Esot+Sanayi+Sitesi+D+Blok+Basaksehir+Istanbul",
  },
};
