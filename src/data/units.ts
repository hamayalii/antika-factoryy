/**
 * Single source of truth for the machine-readable unit catalog.
 *
 * The marketing site's product, special-work and artwork definitions live in
 * the sibling data modules. This module projects them into the public
 * /data/units.json shape, so pages and the build-time generator read the same
 * definitions and no catalog data is duplicated.
 */
import {
  productCategories,
  verifiedProducts,
  lightingProducts,
  shelvesProducts,
  type ProductCategory,
  type VerifiedProduct,
} from "./productData";
import { SPECIAL_WORKS_ITEMS } from "./specialWorksData";
import { ARTWORKS_DATA } from "./artworksData";
import { dictionaries } from "../i18n/translations";

export * from "./productData";
export * from "./specialWorksData";
export * from "./artworksData";

export type UnitLanguage = "ku" | "ar" | "en";

export interface CatalogText {
  ku: string | null;
  ar: string | null;
  en: string | null;
}

export interface CatalogCategory {
  id: string;
  name: CatalogText;
  sort: number;
}

export interface CatalogUnit {
  id: string;
  category_id: string | null;
  name: CatalogText;
  short_description: CatalogText;
  specs: CatalogText;
  default_size: string | null;
  area_m2: number | null;
  image_url: string | null;
  gallery: string[];
  page_url: string | null;
  tags: string[];
  active: boolean;
  sort: number;
  updated_at: string | null;
  price_note?: CatalogText;
}

export interface UnitsCatalog {
  schema_version: 1;
  generated_at: string;
  source: string;
  categories: CatalogCategory[];
  units: CatalogUnit[];
}

const DEFAULT_SITE_URL = "https://antika-factory.netlify.app";

/** Strip markup and surrounding whitespace; empty values become null. */
export function cleanText(value: string | null | undefined): string | null {
  if (value === null || value === undefined) return null;
  const plain = String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > 0 ? plain : null;
}

function localized(ku: unknown, ar: unknown, en: unknown): CatalogText {
  return {
    ku: cleanText(ku as string | null | undefined),
    ar: cleanText(ar as string | null | undefined),
    en: cleanText(en as string | null | undefined),
  };
}

function absoluteUrl(value: string | null | undefined, source: string): string | null {
  const cleaned = cleanText(value);
  if (!cleaned) return null;
  try {
    return new URL(cleaned, `${source.replace(/\/+$/, "")}/`).href;
  } catch {
    return null;
  }
}

function absoluteUrls(values: string[], source: string): string[] {
  return values
    .map((value) => absoluteUrl(value, source))
    .filter((value): value is string => Boolean(value));
}

function parseAreaM2(value: string | null | undefined): number | null {
  const cleaned = cleanText(value);
  if (!cleaned) return null;
  const match = cleaned.match(/(\d+(?:\.\d+)?)\s*(?:m\u00b2|m2|sq\s*m|\u0645\u00b2)/i);
  if (!match) return null;
  const area = Number(match[1]);
  return Number.isFinite(area) ? area : null;
}

function categoryNameFromTranslations(key: "nav.specialWorks" | "nav.artworks"): CatalogText {
  return {
    ku: cleanText(dictionaries.ku[key]),
    ar: cleanText(dictionaries.ar[key]),
    en: cleanText(dictionaries.en[key]),
  };
}

function productCategoryEntry(category: ProductCategory, sort: number): CatalogCategory {
  return {
    id: category.id,
    name: localized(category.titleKu, category.titleAr, category.titleEn),
    sort,
  };
}

function productUnit(
  product: VerifiedProduct,
  source: string,
  sort: number,
  pageUrl: string,
): CatalogUnit {
  return {
    id: product.id,
    category_id: product.categoryId,
    name: localized(product.titleKu, product.titleAr, product.titleEn),
    short_description: localized(
      product.shortDescriptionKu,
      product.shortDescriptionAr,
      product.shortDescriptionEn,
    ),
    specs: localized(product.descriptionKu, product.descriptionAr, product.descriptionEn),
    default_size: cleanText(product.dimensionsRaw ?? product.dimensionsEn),
    area_m2: parseAreaM2(product.areaRaw),
    image_url: absoluteUrl(product.images[0], source),
    gallery: absoluteUrls(product.images.slice(1), source),
    page_url: absoluteUrl(pageUrl, source),
    tags: [product.categoryId, ...(product.isComingSoon ? ["coming-soon"] : [])],
    active: true,
    sort,
    updated_at: null,
  };
}

function specialWorkUnit(
  work: (typeof SPECIAL_WORKS_ITEMS)[number],
  source: string,
  sort: number,
): CatalogUnit {
  const specs = (items: string[]) =>
    items.map(cleanText).filter((item): item is string => Boolean(item)).join("\n") || null;

  return {
    id: work.id,
    category_id: "special-works",
    name: localized(work.title, work.titleAr, work.titleEn),
    short_description: localized(work.desc, work.descAr, work.descEn),
    specs: {
      ku: specs(work.features),
      ar: specs(work.featuresAr),
      en: specs(work.featuresEn),
    },
    default_size: null,
    area_m2: null,
    image_url: absoluteUrl(work.img, source),
    gallery: [],
    page_url: absoluteUrl(`/?work=${work.id}#special-works`, source),
    tags: ["special-works", work.id],
    active: true,
    sort,
    updated_at: null,
  };
}

function artworkUnit(
  artwork: (typeof ARTWORKS_DATA)[number],
  source: string,
  sort: number,
): CatalogUnit {
  return {
    id: artwork.id,
    category_id: "artworks",
    name: localized(artwork.title.ku, artwork.title.ar, artwork.title.en),
    short_description: { ku: null, ar: null, en: null },
    specs: { ku: null, ar: null, en: null },
    default_size: null,
    area_m2: null,
    image_url: absoluteUrl(artwork.images[0], source),
    gallery: absoluteUrls(artwork.images.slice(1), source),
    page_url: null,
    tags: ["artworks", artwork.id],
    active: true,
    sort,
    updated_at: null,
  } satisfies CatalogUnit;
}

const ARTWORKS_WITH_DEDICATED_PRODUCT_PAGES = new Set(["lighting", "shelves"]);

export function buildUnitsCatalog(
  siteUrl: string = DEFAULT_SITE_URL,
  generatedAt: Date = new Date(),
): UnitsCatalog {
  const source = (siteUrl || DEFAULT_SITE_URL).replace(/\/+$/, "");
  const categories: CatalogCategory[] = productCategories.map((category, index) =>
    productCategoryEntry(category, (index + 1) * 10),
  );

  const lighting = lightingProducts[0];
  const shelves = shelvesProducts[0];

  if (lighting) {
    categories.push({
      id: "lighting",
      name: localized(lighting.categoryTitleKu, lighting.categoryTitleAr, lighting.categoryTitleEn),
      sort: (categories.length + 1) * 10,
    });
  }
  if (shelves) {
    categories.push({
      id: "shelves",
      name: localized(shelves.categoryTitleKu, shelves.categoryTitleAr, shelves.categoryTitleEn),
      sort: (categories.length + 1) * 10,
    });
  }
  categories.push({
    id: "special-works",
    name: categoryNameFromTranslations("nav.specialWorks"),
    sort: (categories.length + 1) * 10,
  });
  categories.push({
    id: "artworks",
    name: categoryNameFromTranslations("nav.artworks"),
    sort: (categories.length + 1) * 10,
  });

  let sort = 0;
  const nextSort = () => (sort += 10);

  const units: CatalogUnit[] = [];

  for (const product of verifiedProducts) {
    units.push(productUnit(product, source, nextSort(), `/products/${product.slug}`));
  }
  for (const product of lightingProducts) {
    units.push(productUnit(product, source, nextSort(), "/products/lighting"));
  }
  for (const product of shelvesProducts) {
    units.push(productUnit(product, source, nextSort(), "/products/shelves"));
  }
  for (const work of SPECIAL_WORKS_ITEMS) {
    units.push(specialWorkUnit(work, source, nextSort()));
  }
  for (const artwork of ARTWORKS_DATA) {
    if (ARTWORKS_WITH_DEDICATED_PRODUCT_PAGES.has(artwork.id)) continue;
    units.push(artworkUnit(artwork, source, nextSort()));
  }

  return {
    schema_version: 1,
    generated_at: generatedAt.toISOString(),
    source,
    categories,
    units,
  };
}

