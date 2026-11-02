import type { Language } from "../i18n/languages";

/**
 * Shared single source of truth for "کارە هونەرییەکان" (Artworks / Projects).
 *
 * Items with dedicated detail pages:
 * 1. ستوونەکانی ڕووناکی -> /products/lighting
 * 2. ڕەفەکان -> /products/shelves
 *
 * Plus the 16 project/craft disciplines:
 * - Each item provides localized titles in Kurdish (ku), Arabic (ar), and English (en).
 * - Image properties explicitly set to null/empty values where applicable.
 */

export interface LocalizedText {
  ku: string;
  ar: string;
  en: string;
  [key: string]: string;
}

export interface ArtworkItem {
  id: string;
  title: LocalizedText;
  imageUrl: null;
  thumbnail: "";
  cover_image: false;
  image: null;
  images: string[];
  path: string;
  hasPage?: boolean;
}

/**
 * Returns localized string for field with fallback to Kurdish.
 */
export function getLocalized(
  field: LocalizedText | string | undefined | null,
  lang: Language | string
): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[lang] || field.ku || "";
}

export const ARTWORKS_DATA: ArtworkItem[] = [
  {
    id: "lighting",
    title: {
      ku: "ستوونەکانی ڕووناکی",
      ar: "أعمدة الإضاءة",
      en: "Lighting Columns",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/products/lighting",
    hasPage: true,
  },
  {
    id: "shelves",
    title: {
      ku: "ڕەفەکان",
      ar: "الرفوف",
      en: "Shelves",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/products/shelves",
    hasPage: true,
  },
  {
    id: "cooling-systems",
    title: {
      ku: "سیستەمەکانی ساردکردنەوە",
      ar: "أنظمة التبريد",
      en: "Cooling Systems",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=cooling-systems",
  },
  {
    id: "wood-works",
    title: {
      ku: "کارە دارینەکان",
      ar: "الأعمال الخشبية",
      en: "Woodworks",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=wood-works",
  },
  {
    id: "metal-works",
    title: {
      ku: "کارە ئاسنینەکان",
      ar: "الأعمال المعدنية",
      en: "Metalworks",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=metal-works",
  },
  {
    id: "conference-hall-equipment",
    title: {
      ku: "ئامێرەکانی هۆڵی کۆبوونەوە",
      ar: "تجهيزات قاعات المؤتمرات",
      en: "Conference Hall Equipment",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=conference-hall-equipment",
  },
  {
    id: "outdoor-seating",
    title: {
      ku: "شوێنی دانیشتنی دەرەوە",
      ar: "جلسات خارجية",
      en: "Outdoor Seating",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=outdoor-seating",
  },
  {
    id: "exhaust-ventilation",
    title: {
      ku: "ئامێرەکانی بەتاڵکردنەوە / هەواکێش",
      ar: "أنظمة التهوية والشفط",
      en: "Exhaust & Ventilation Systems",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=exhaust-ventilation",
  },
  {
    id: "kitchen-decor",
    title: {
      ku: "دیکۆری چێشتخانەکان",
      ar: "ديكور المطابخ",
      en: "Kitchen Decor",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=kitchen-decor",
  },
  {
    id: "contracting-and-decor",
    title: {
      ku: "بەڵێندەرایەتی و دیکۆر",
      ar: "المقاولات والديكور",
      en: "Contracting & Decor",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=contracting-and-decor",
  },
  {
    id: "auxiliary-medical-devices",
    title: {
      ku: "ئامێرە پزیشکییە یارمەتیدەرەکان",
      ar: "الأجهزة الطبية المساعدة",
      en: "Auxiliary Medical Devices",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=auxiliary-medical-devices",
  },
  {
    id: "ramadan-and-annual-events-seating",
    title: {
      ku: "دانیشتنەکانی تایبەت بە ڕەمەزان و بۆنە ساڵانەکان",
      ar: "جلسات خاصة برمضان والفعاليات السنوية",
      en: "Ramadan & Annual Events Seating",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=ramadan-and-annual-events-seating",
  },
  {
    id: "logistics-trolleys-and-scaffolding",
    title: {
      ku: "عەرەبانە لۆجستییەکان و ئەسکەلەکان",
      ar: "عربات لوجستية وسقالات",
      en: "Logistics Trolleys & Scaffolding",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=logistics-trolleys-and-scaffolding",
  },
  {
    id: "hotel-and-restaurant-supplies",
    title: {
      ku: "پێداویستییەکانی هۆتێل و چێشتخانە",
      ar: "مستلزمات الفنادق والمطاعم",
      en: "Hotel & Restaurant Supplies",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=hotel-and-restaurant-supplies",
  },
  {
    id: "doors",
    title: {
      ku: "دەرگاکان",
      ar: "الأبواب",
      en: "Doors",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=doors",
  },
  {
    id: "renovation-and-maintenance-works",
    title: {
      ku: "کارەکانی چاککردنەوە",
      ar: "أعمال التجديد والصيانة",
      en: "Renovation & Maintenance Works",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=renovation-and-maintenance-works",
  },
  {
    id: "canopies-and-ceilings",
    title: {
      ku: "سابات و سەقفەکان",
      ar: "المظلات والأسقف",
      en: "Canopies & Ceilings",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=canopies-and-ceilings",
  },
  {
    id: "gardens",
    title: {
      ku: "باخچەکان",
      ar: "الحدائق",
      en: "Gardens",
    },
    imageUrl: null,
    thumbnail: "",
    cover_image: false,
    image: null,
    images: [],
    path: "/?artwork=gardens",
  },
];
