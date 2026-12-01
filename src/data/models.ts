import { AddonOption, DeliveryCountry, ModuvaModel } from '../types/moduva';

export const MODUVA_MODELS: ModuvaModel[] = [
  {
    id: 'compact',
    name: 'MODUVA Compact',
    shortName: 'Compact',
    area: '25 m²',
    dimensions: '6.25 × 4.0 m',
    energyClass: 'A+',
    price: 29900,
    beds: '1',
    exteriorSrc: '/assets/aistudio/compact_62a2bcf0.jpeg',
    gallery: [
      {
        key: 'compact-kitchen',
        labelKey: 'roomKitchen',
        src: '/assets/aistudio/moduva_compact_living_kitchen_d8811130.jpg',
      },
      {
        key: 'compact-bath',
        labelKey: 'roomBath',
        src: '/assets/aistudio/moduva_compact_bathroom_95d4ac9a.jpg',
      },
    ],
    priceLabel: {
      en: 'From €29,900',
      hu: '29 900 €-tól',
    },
    heroSubKey: 'heroPreviewCompactSub',
    timelineKey: 'timelineCompact',
    featured: false,
    short: {
      en: 'Compact 25 m² modular home with 1 bedroom, bathroom, kitchen, and living area.',
      hu: 'Kompakt 25 m²-es otthon 1 hálószobával, fürdőszobával, konyhával és nappalival.',
    },
    fullDesc: {
      en: 'A compact 25 m² modular home designed for individuals and couples. It includes a private bedroom, full bathroom, integrated kitchen, and bright living area engineered for efficient footprint use and rapid single-crane installation.',
      hu: 'Kompakt, 25 m²-es moduláris otthon egyedülállóknak és pároknak: külön hálószoba, teljes értékű fürdőszoba, beépített konyha és világos nappali gyors, egynapos darus telepítéssel.',
    },
    target: {
      en: 'Singles & Couples',
      hu: 'Egyedülállók & Párok',
    },
    specs: {
      en: ['1 Bedroom', '1 Bathroom', '6.25 × 4.0 m', 'Energy Class A+'],
      hu: ['1 hálószoba', '1 fürdőszoba', '6,25 × 4,0 m', 'A+ energiaosztály'],
    },
    features: {
      en: [
        'Triple-glazed architectural glass doors and bright living/kitchen zone',
        'Walk-in shower bathroom with backlit LED mirror & concealed plumbing',
        'Separate acoustic-insulated bedroom zone with built-in storage readiness',
        'Turnkey factory finish ready for single-day crane placement',
      ],
      hu: [
        'Háromrétegű üvegajtós, világos nappali és konyharész',
        'Zuhanyzós fürdőszoba LED tükörrel és rejtett gépészettel',
        'Külön hangszigetelt hálórész beépített tárolási lehetőséggel',
        'Üzemi kulcsrakész kivitel egynapos darus telepítéshez',
      ],
    },
  },
  {
    id: 'living',
    name: 'MODUVA Living',
    shortName: 'Living',
    area: '55 m²',
    dimensions: '11.0 × 5.0 m',
    energyClass: 'A+',
    price: 59900,
    beds: '2',
    exteriorSrc: '/assets/aistudio/living_704a01ac.jpeg',
    gallery: [
      {
        key: 'living-kitchen',
        labelKey: 'roomKitchen',
        src: '/assets/aistudio/moduva_living_living_kitchen_13eb2018.jpg',
      },
      {
        key: 'living-bath',
        labelKey: 'roomBath',
        src: '/assets/aistudio/moduva_living_bathroom_6360e71f.jpg',
      },
    ],
    priceLabel: {
      en: 'From €59,900',
      hu: '59 900 €-tól',
    },
    heroSubKey: 'heroPreviewLivingSub',
    timelineKey: 'timelineLiving',
    featured: true,
    short: {
      en: 'Comfortable 55 m² modular home with 2 bedrooms, spacious living room, and kitchen.',
      hu: 'Kényelmes 55 m²-es otthon 2 hálószobával, tágas nappalival és modern konyhával.',
    },
    fullDesc: {
      en: 'A balanced 55 m² modular residence engineered for couples and small families. Dual bedrooms flank an expansive open-plan living and kitchen volume with high thermal insulation and full four-season climate performance.',
      hu: 'Kiegyensúlyozott, 55 m²-es moduláris otthon pároknak és kis családoknak. Két hálószoba öleli körbe a tágas nappali-konyha teret, négyévszakos hőszigeteléssel.',
    },
    target: {
      en: 'Couples & Families',
      hu: 'Párok & Kis családok',
    },
    specs: {
      en: ['2 Bedrooms', '11.0 × 5.0 m', 'Modern Kitchen', 'Energy Class A+'],
      hu: ['2 hálószoba', '11,0 × 5,0 m', 'Modern konyha', 'A+ energiaosztály'],
    },
    features: {
      en: [
        'Spacious L-shaped living lounge connected to a full culinary kitchen',
        'Architectural bathroom with frameless walk-in shower & towel warmer',
        'Two private bedrooms designed for family comfort or home office use',
        'High-density structural insulation engineered for year-round Central European climate',
      ],
      hu: [
        'Tágas L-alakú nappali teljes értékű modern konyhával',
        'Elegáns fürdőszoba üvegfalas zuhanyzóval és törölközőszárítóval',
        'Két különálló hálószoba családoknak vagy dolgozószobának',
        'Kiváló hőszigetelés egész éves közép-európai használatra',
      ],
    },
  },
  {
    id: 'premium',
    name: 'MODUVA Premium',
    shortName: 'Premium',
    area: '90 m²',
    dimensions: '15.0 × 6.0 m',
    energyClass: 'A++',
    price: 99900,
    beds: '3',
    exteriorSrc: '/assets/aistudio/premium_0ded3385.jpeg',
    gallery: [
      {
        key: 'premium-kitchen',
        labelKey: 'roomKitchen',
        src: '/assets/aistudio/moduva_premium_living_kitchen_ae9dfe22.jpg',
      },
      {
        key: 'premium-bath',
        labelKey: 'roomBath',
        src: '/assets/aistudio/moduva_premium_bathroom_383cd57f.jpg',
      },
    ],
    priceLabel: {
      en: 'From €99,900',
      hu: '99 900 €-tól',
    },
    heroSubKey: 'heroPreviewPremiumSub',
    timelineKey: 'timelinePremium',
    featured: false,
    short: {
      en: 'Premium 90 m² home with 3 bedrooms, large living area, modern kitchen, and private terrace.',
      hu: 'Prémium 90 m²-es otthon 3 hálószobával, nagy nappalival, modern konyhával és privát terasszal.',
    },
    fullDesc: {
      en: 'Our flagship 90 m² architectural residence with three bedrooms, an expansive open living and dining salon, bespoke kitchen, spa-grade bathroom, and integrated timber deck terrace for private estates or hospitality developments.',
      hu: 'Zászlóshajó 90 m²-es építészeti modellünk három hálószobával, tágas nappali-étkező szalonnal, egyedi konyhával, wellness fürdőszobával és privát fa terasszal.',
    },
    target: {
      en: 'Families & Developers',
      hu: 'Családok & Fejlesztők',
    },
    specs: {
      en: ['3 Bedrooms', '15.0 × 6.0 m', 'Private Terrace', 'Energy Class A++'],
      hu: ['3 hálószoba', '15,0 × 6,0 m', 'Privát terasz', 'A++ energiaosztály'],
    },
    features: {
      en: [
        'Expansive open-plan kitchen, dining & panoramic lounge volume',
        'Spa-grade natural stone bathroom with freestanding tub & glass shower',
        'Three bedrooms plus covered private outdoor timber terrace',
        'Customizable interior architectural finishes for private or hospitality use',
      ],
      hu: [
        'Hatalmas nyitott konyha, étkező és panorámás nappali',
        'Wellness fürdőszoba szabadon álló káddal és zuhanyzóval',
        'Három hálószoba és fedett privát kültéri fa terasz',
        'Testreszabható prémium belsőépítészeti anyaghasználat',
      ],
    },
  },
];

export const CONFIGURATOR_ADDONS: AddonOption[] = [
  { id: 'solar', price: 4500, labelKey: 'addonSolar' },
  { id: 'smart', price: 2200, labelKey: 'addonSmart' },
  { id: 'glass', price: 3100, labelKey: 'addonGlass' },
  { id: 'install', price: 3800, labelKey: 'addonInstall' },
];

export const DELIVERY_COUNTRIES: Array<{
  value: DeliveryCountry;
  code: string;
  tag: string;
  leadTime: Record<'en' | 'hu', string>;
  labelKey: 'countryHU' | 'countryAT' | 'countryCZ' | 'countryDE';
  descKey: 'marketHUDesc' | 'marketATDesc' | 'marketCZDesc' | 'marketDEDesc';
}> = [
  {
    value: 'Hungary',
    code: 'HU',
    tag: 'HQ: Szeged',
    leadTime: { en: '1–2 days transit', hu: '1–2 nap szállítás' },
    labelKey: 'countryHU',
    descKey: 'marketHUDesc',
  },
  {
    value: 'Austria',
    code: 'AT',
    tag: 'EU Logistics',
    leadTime: { en: '2–3 days transit', hu: '2–3 nap szállítás' },
    labelKey: 'countryAT',
    descKey: 'marketATDesc',
  },
  {
    value: 'Czech Republic',
    code: 'CZ',
    tag: 'EU Logistics',
    leadTime: { en: '2–4 days transit', hu: '2–4 nap szállítás' },
    labelKey: 'countryCZ',
    descKey: 'marketCZDesc',
  },
  {
    value: 'Germany',
    code: 'DE',
    tag: 'EU Logistics',
    leadTime: { en: '3–5 days transit', hu: '3–5 nap szállítás' },
    labelKey: 'countryDE',
    descKey: 'marketDEDesc',
  },
];
