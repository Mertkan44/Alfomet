import type { SiteContent } from "../types";

/**
 * Draft English translation of the client-supplied Turkish copy.
 * TODO(client): review/approve before launch — the source of truth is
 * src/content/tr/index.ts.
 */
export const content: SiteContent = {
  kurumsal: {
    foundingStory: [
      "Alfomet Alüminyum was founded in 2013 by Hüseyin Eroğlu to meet the aluminum industry's supply needs. Starting out with aluminum ingot supply, the company closely followed changing industry needs and customer demands, and quickly shifted its focus to the flat aluminum product group.",
      "Since its founding, Alfomet Alüminyum has continued its operations with a reliable supply approach, a focus on quality products, and a customer-satisfaction-driven service philosophy, offering tailored solutions to business partners active in a wide range of industries.",
      "Today, thanks to our strong supply network, flexible service approach, and industry experience, we continue to be a trusted solution partner for our customers, steadily pursuing sustainable growth while adapting to changing market conditions.",
    ],
    targetAudience:
      "At Alfomet Alüminyum, we serve as a solution partner primarily to industrial enterprises, as well as companies operating in packaging, food, cooling systems, HVAC, white goods, automotive, cable, and various manufacturing sectors. We work with a broad customer portfolio ranging from small and medium-sized businesses to large industrial enterprises, offering tailored aluminum solutions to companies both in Turkey and abroad.",
    differentiatorsTitle: "What Sets Us Apart",
    differentiators: [
      "Tailored production/supply",
      "Fast turnaround",
      "Reliable supply network",
      "Working with quality manufacturers",
      "Flexible order management",
    ],
  },
  urunler: {
    intro:
      "Our strongest product group consists of aluminum foil and aluminum coil products. We provide fast and reliable solutions tailored to different industries by supplying custom sizes based on customer demand.",
    products: [
      {
        slug: "aluminyum-rulo",
        title: "Aluminum Coil",
        description:
          "Aluminum coil products supplied in custom sizes based on customer demand, suited to the needs of different industries.",
        image: "/images/products/aluminyum-rulo.jpg",
      },
      {
        slug: "aluminyum-folyo",
        title: "Aluminum Foil",
        description:
          "One of our strongest product groups, aluminum foil is supplied for a wide range of uses with fast and reliable delivery.",
        image: "/images/products/aluminyum-folyo.jpg",
      },
      {
        slug: "aluminyum-levha",
        title: "Aluminum Sheet",
        description:
          "Aluminum sheet supply in the sizes and quality required by industrial enterprises.",
        image: "/images/products/aluminyum-levha.jpg",
      },
      {
        slug: "gold-folyo",
        title: "Gold Foil",
        description:
          "Gold foil product supply tailored to the specific demands of different industries.",
        image: "/images/products/gold-folyo.jpg",
      },
      {
        slug: "laminasyonlu-urunler",
        title: "Laminated Products",
        description: "Custom laminated aluminum product solutions.",
        image: "/images/products/laminasyonlu-urunler.jpg",
      },
      {
        slug: "istege-ozel-tedarik",
        title: "Custom Supply",
        description:
          "For non-standard requests, we offer custom supply solutions with flexible order management.",
        image: "/images/products/istege-ozel-tedarik.jpg",
      },
    ],
  },
  hizmetler: {
    intro:
      "We stand by our customers at every stage of the supply process, offering slitting, coating, cutting, packaging, and shipping services tailored to their needs.",
    services: [
      {
        variant: "photo",
        title: "Contract Slitting",
        description: "We provide coil slitting service to the sizes requested.",
        image: "/images/services/fason-dilme.jpg",
      },
      {
        variant: "photo",
        title: "Contract Coating",
        description:
          "We provide coating services in different thicknesses and colors.",
        image: "/images/services/fason-laklama.jpg",
      },
      {
        variant: "photo",
        title: "Custom Cutting",
        description: "We carry out length cutting to your specifications.",
        image: "/images/services/ozel-olcu-kesim.jpg",
      },
      {
        variant: "photo",
        title: "Packaging",
        description: "We package your products safely and carefully.",
        image: "/images/services/paketleme.jpg",
      },
      {
        variant: "photo",
        title: "Shipping",
        description: "We provide timely and secure delivery.",
        image: "/images/services/sevkiyat.jpg",
      },
    ],
  },
  sektorler: {
    intro:
      "At Alfomet Alüminyum, we offer tailored aluminum solutions primarily to industrial enterprises and business partners operating across a range of industries.",
    sectors: [
      "Cooling Systems (HVAC)",
      "Packaging",
      "Food",
      "Cosmetics",
      "White Goods",
      "Industrial Manufacturing",
    ],
    coverage:
      "We serve as a solution partner to numerous industrial enterprises operating across Turkey.",
  },
  kalite: {
    statement:
      "At Alfomet Alüminyum, all products we supply are manufactured in accordance with relevant national and international quality standards and hold the necessary quality documentation and certifications. The manufacturers we work with produce within the quality management systems and technical standards required by the industry.",
  },
  home: {
    whyAlfometAdvantages: [
      { title: "Fast Turnaround", description: "On-time delivery" },
      {
        title: "Quality Products",
        description: "Products at high quality standards",
      },
      {
        title: "Competitive Pricing",
        description: "Favorable and competitive price advantage",
      },
      {
        title: "Technical Support",
        description: "Our expert team is by your side",
      },
      {
        title: "Reliable Supply",
        description: "Consistent stock and supply through a strong network",
      },
    ],
  },
  contact: {
    phone: "+90 (212) 549 84 34",
    phoneHref: "+902125498434",
    email: "info@alfomet.com.tr",
    email2: "demir@alfomet.com.tr",
    address: [
      "İkitelli OSB, Esot Industrial Site,",
      "D Block, Başakşehir / Istanbul, Türkiye",
    ],
    whatsapp: "+90 530 123 22 12",
    whatsappHref: "905301232212",
    companyName: "Alfomet Alüminyum San. ve Tic. Ltd. Şti.",
    mapUrl: "https://maps.google.com/?q=Ikitelli+OSB+Esot+Sanayi+Sitesi+D+Blok+Basaksehir+Istanbul",
  },
};
