import { AddonOption, DeliveryCountry, ModuvaModel } from '../types/moduva';

export const MODUVA_MODELS: ModuvaModel[] = [
  {
    id: 'compact',
    name: 'MODUVA Compact',
    shortName: 'Compact',
    area: '25 m²',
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
      en: 'A compact 25 m² modular home designed for individuals and couples. It includes a bedroom, bathroom, kitchen and living area. Its small size makes it affordable, practical and easy to install.',
      hu: 'Kompakt, 25 m²-es moduláris otthon egyedülállóknak és pároknak: hálószoba, fürdőszoba, konyha és nappali egyben. Kis mérete miatt megfizethető, praktikus és könnyen telepíthető.',
    },
    target: {
      en: 'Singles & Couples',
      hu: 'Egyedülállók & Párok',
    },
    specs: {
      en: ['1 Bedroom', '1 Bathroom', 'Kitchen & Living', 'Fast Install'],
      hu: ['1 hálószoba', '1 fürdőszoba', 'Konyha és nappali', 'Gyors telepítés'],
    },
    features: {
      en: [
        'Modern glass doors and bright living/kitchen zone',
        'Modern walk-in shower bathroom with LED mirror',
        'Separate comfortable bedroom area',
        'Affordable and quick turnkey installation',
      ],
      hu: [
        'Modern üvegajtós, világos nappali és konyharész',
        'Modern zuhanyzós fürdőszoba LED tükörrel',
        'Külön kényelmes hálórész',
        'Megfizethető, gyors kulcsrakész telepítés',
      ],
    },
  },
  {
    id: 'living',
    name: 'MODUVA Living',
    shortName: 'Living',
    area: '55 m²',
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
      en: 'A comfortable 55 m² modular home designed for couples and small families. It offers two bedrooms, a spacious living room, a modern kitchen and a bathroom, combining comfort with energy efficiency.',
      hu: 'Kényelmes, 55 m²-es moduláris otthon pároknak és kis családoknak. Két hálószobával, tágas nappalival, modern konyhával és fürdőszobával, magas energiahatékonysággal.',
    },
    target: {
      en: 'Couples & Families',
      hu: 'Párok & Kis családok',
    },
    specs: {
      en: ['2 Bedrooms', 'Spacious Living', 'Modern Kitchen', 'Energy Efficient'],
      hu: ['2 hálószoba', 'Tágas nappali', 'Modern konyha', 'Energiahatékony'],
    },
    features: {
      en: [
        'Spacious L-shaped living area with modern kitchen',
        'Elegant bathroom with walk-in shower & heated towel rack',
        'Two quiet bedrooms for couples or small families',
        'High thermal efficiency for year-round living',
      ],
      hu: [
        'Tágas L-alakú nappali modern konyhával',
        'Elegáns fürdőszoba zuhanyzóval és törölközőszárítóval',
        'Két külön hálószoba pároknak és családoknak',
        'Kiváló hőszigetelés egész éves lakhatáshoz',
      ],
    },
  },
  {
    id: 'premium',
    name: 'MODUVA Premium',
    shortName: 'Premium',
    area: '90 m²',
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
      en: 'A premium 90 m² modular home with three bedrooms, a large living area, a modern kitchen and a private terrace. It offers more space, high-quality materials and customizable interior design.',
      hu: 'Prémium 90 m²-es moduláris otthon három hálószobával, nagy nappalival, modern konyhával és privát terasszal. Több teret, prémium anyagokat és testreszabható belső designt kínál.',
    },
    target: {
      en: 'Families & Developers',
      hu: 'Családok & Fejlesztők',
    },
    specs: {
      en: ['3 Bedrooms', 'Private Terrace', 'Large Living Area', 'Custom Interior'],
      hu: ['3 hálószoba', 'Privát terasz', 'Nagy nappali', 'Egyedi belső'],
    },
    features: {
      en: [
        'Expansive open-plan kitchen, dining & lounge area',
        'Spa-style marble bathroom with tub & glass shower',
        'Three bedrooms & private outdoor terrace',
        'High-end materials and custom interior design',
      ],
      hu: [
        'Hatalmas nyitott konyha, étkező és nappali',
        'Wellness fürdőszoba szabadon álló káddal és zuhanyzóval',
        'Három hálószoba és privát kültéri terasz',
        'Prémium anyagok és egyedi belsőépítészet',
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
  labelKey: 'countryHU' | 'countryAT' | 'countryCZ' | 'countryDE';
  descKey: 'marketHUDesc' | 'marketATDesc' | 'marketCZDesc' | 'marketDEDesc';
}> = [
  { value: 'Hungary', code: 'HU', tag: 'HQ: Szeged', labelKey: 'countryHU', descKey: 'marketHUDesc' },
  { value: 'Austria', code: 'AT', tag: 'EU', labelKey: 'countryAT', descKey: 'marketATDesc' },
  { value: 'Czech Republic', code: 'CZ', tag: 'EU', labelKey: 'countryCZ', descKey: 'marketCZDesc' },
  { value: 'Germany', code: 'DE', tag: 'EU', labelKey: 'countryDE', descKey: 'marketDEDesc' },
];
