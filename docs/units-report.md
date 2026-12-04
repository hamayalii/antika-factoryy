# Antika Factory units catalog — final verification report

Generated: 2026-12-04  
Catalog build timestamp (`generated_at`): 2026-12-03T20:45:15.820Z  
Public origin (`source`): https://antika-factory.netlify.app

## Public URLs

- https://antika-factory.netlify.app/data/units.json
- https://antika-factory.netlify.app/data/units.schema.json

> **Deployment status:** the implementation is complete and verified locally, but this
> environment has no Netlify credentials and no deploy was performed. The currently
> deployed site still returns the old SPA `index.html` for `/data/units.json`.
> Once this commit is deployed, Netlify serves the generated static JSON (static
> files take precedence over the unforced SPA rewrite).

## Counts

- **13 categories**
- **55 units**
- Composition: 31 core products + 1 lighting unit + 1 shelving unit + 6 special works + 16 artwork services = 55.
- `schema_version`: 1
- JSON Schema: draft 2020-12, `$id`: https://antika-factory.netlify.app/data/units.schema.json

### Categories

| id | English | Kurdish | Arabic | units |
| --- | --- | --- | --- | --- |
| `as` | AS Service Capsules | کەپسولەکانی خزمەتگوزاری AS | كبسولات الخدمات AS | 5 |
| `am` | AM Capsule Series | کەپسولەکانی ئیش و کاری AM | كبسولات العمل AM | 5 |
| `al` | AL Residential Capsule Series | کەپسولەکانی نیشتەجێبوونی AL | كبسولات السكن AL | 6 |
| `container-house` | Container House | خانووی حاویە | منزل الحاوية | 1 |
| `standard-house` | Standard Modular Cabin | کابینەی ئاسایی | الكابينة القياسية | 1 |
| `garden-house` | Garden House | خانووی باخچە | منزل الحديقة | 1 |
| `cabin-house` | Cabin House | خانووی کوخ | منزل الكوخ | 1 |
| `concrete-house` | Concrete House | خانووی کۆنکریت | المنزل الخرساني | 1 |
| `koshk` | KA Commercial Kiosks | کۆشکەکان | أكشاك KA التجارية | 10 |
| `lighting` | Lighting | لایتی ڕووناکی | الإضاءة | 1 |
| `shelves` | Shelves | ڕەفەکان | الرفوف | 1 |
| `special-works` | Our Special Works | کارە تایبەتەکانمان | أعمالنا الخاصة | 6 |
| `artworks` | Artworks | کارە هونەرییەکان | الأعمال الفنية | 16 |

## Verification results

| Check | Result | Evidence |
| --- | --- | --- |
| Build succeeds | **PASS** | `npm run build` completed; Vite emitted `dist/data/units.json` and `dist/data/units.schema.json`. |
| `npm run validate:units` | **PASS** | `✔ units.json is valid (13 categories, 55 units)`. |
| Validation fails the build clearly | **PASS** | A deliberately mutated `schema_version: 2` produced two schema errors and exit code 1; restored file validates again. |
| `generated_at` changes every build | **PASS** | Test build `2026-12-03T20:43:53.458Z` → final build `2026-12-03T20:45:15.820Z` (earlier builds 19:41:21Z and 20:11:35Z also differ). |
| Screenshots: every page, 1440px + 390px | **PASS** | 52 routes × 2 viewports = 104 full-page screenshots per side, 208 total. **104/104 pixel-identical** before vs after. |
| HTTP headers and body | **PASS** | 21/21 checks: 200, `application/json; charset=utf-8`, `Cache-Control: public, max-age=300`, `Access-Control-Allow-Origin: *`, `X-Robots-Tag: noindex`. |
| Kurdish + Arabic intact | **PASS** | Downloaded bytes match `dist/data/units.json` (SHA-256); no `\uXXXX` escapes; sample names render correctly. |
| Schema URL returns 200 | **PASS** | `/data/units.schema.json` → 200 JSON; draft 2020-12. |
| Every unit appears once | **PASS** | Independent audit matched all 55 source items exactly once; no extras. |
| No invented data | **PASS** | Independent audit compared every localized name/description/spec and dimension string to the source modules. |
| Stable ids | **PASS** | Renaming `monitoring-capsule`'s English display name left its id `monitoring-capsule` unchanged. |
| Removal reflected after rebuild | **PASS** | Test build with `gardens` removed produced 54 units and no `gardens`; reverted build produced 55 units with `gardens` restored. |
| SPA fallback does not swallow `/data/*` | **PASS** | Existing `/data/units.json` → 200 JSON; missing `/data/missing.json` → 404 JSON; SPA route → 200 HTML. Netlify serves static files before unforced redirects. |
| Robots + sitemap exclusions | **PASS** | `robots.txt` contains `Disallow: /data/`; `dist/sitemap.xml` contains no `/data/` URL. |
| `SITE_URL` override | **PASS** | Test build with `SITE_URL=https://example.org` produced `source: https://example.org` and example.org-based absolute URLs. |
| Netlify headers/config | **PASS** | `netlify.toml` sets the four required `/data/*` headers; the SPA rewrite remains unforced. |
| nginx documentation | **PASS** | Exact location block below, also in `docs/data-headers.md`. |

Screenshot route families: home, `/what-we-do`, products index, capsules/houses/koshk aggregate pages, lighting, shelves, about, gallery, news index, both news articles, all 9 category pages, and all 33 product detail pages.

## Null fields

Missing source values are preserved as JSON `null`; nothing was machine-translated or invented.

```json
{
  "short_description.ku": {
    "count": 16,
    "ids": "cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "short_description.ar": {
    "count": 16,
    "ids": "cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "short_description.en": {
    "count": 16,
    "ids": "cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "specs.ku": {
    "count": 40,
    "ids": "am-32, am-34, am-36, am-38, am-40, al-2, al-4, al-6, al-8, al-f, cl, zl, kl, concrete-house-model, ka-b, ka-p, ka-g, ka-a, am-a2, am-m, am-h, am-s, am-k, am-r, cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "specs.ar": {
    "count": 40,
    "ids": "am-32, am-34, am-36, am-38, am-40, al-2, al-4, al-6, al-8, al-f, cl, zl, kl, concrete-house-model, ka-b, ka-p, ka-g, ka-a, am-a2, am-m, am-h, am-s, am-k, am-r, cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "specs.en": {
    "count": 40,
    "ids": "am-32, am-34, am-36, am-38, am-40, al-2, al-4, al-6, al-8, al-f, cl, zl, kl, concrete-house-model, ka-b, ka-p, ka-g, ka-a, am-a2, am-m, am-h, am-s, am-k, am-r, cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "default_size": {
    "count": 38,
    "ids": "monitoring-capsule, shower-capsule, acoustic-capsule, air-smoke-exchange-capsule, sterilization-room-capsule, concrete-house-model, ka-b, ka-p, ka-g, ka-a, am-a2, am-m, am-h, am-s, am-k, am-r, commercial-kiosks, office-seating, resort-housing, work-camps, food-trucks, tiny-house, cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "area_m2": {
    "count": 52,
    "ids": "monitoring-capsule, shower-capsule, acoustic-capsule, air-smoke-exchange-capsule, sterilization-room-capsule, am-32, am-34, am-36, am-38, am-40, al-2, al-4, al-6, al-8, cl, zl, pl, concrete-house-model, ka-b, ka-p, ka-g, ka-a, am-a2, am-m, am-h, am-s, am-k, am-r, lighting-ambient, shelves-modular, commercial-kiosks, office-seating, resort-housing, work-camps, food-trucks, tiny-house, cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "image_url": {
    "count": 16,
    "ids": "cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "page_url": {
    "count": 16,
    "ids": "cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "updated_at": {
    "count": 55,
    "ids": "monitoring-capsule, shower-capsule, acoustic-capsule, air-smoke-exchange-capsule, sterilization-room-capsule, am-32, am-34, am-36, am-38, am-40, al-2, al-4, al-6, al-8, al-d, al-f, cl, zl, pl, kl, concrete-house-model, ka-b, ka-p, ka-g, ka-a, am-a2, am-m, am-h, am-s, am-k, am-r, lighting-ambient, shelves-modular, commercial-kiosks, office-seating, resort-housing, work-camps, food-trucks, tiny-house, cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "gallery (empty array)": {
    "count": 50,
    "ids": "monitoring-capsule, shower-capsule, acoustic-capsule, air-smoke-exchange-capsule, sterilization-room-capsule, am-32, am-36, am-38, al-2, al-4, al-6, al-8, al-d, al-f, cl, zl, pl, kl, concrete-house-model, ka-b, ka-p, ka-g, am-m, am-h, am-k, am-r, lighting-ambient, shelves-modular, commercial-kiosks, office-seating, resort-housing, work-camps, food-trucks, tiny-house, cooling-systems, wood-works, metal-works, conference-hall-equipment, outdoor-seating, exhaust-ventilation, kitchen-decor, contracting-and-decor, auxiliary-medical-devices, ramadan-and-annual-events-seating, logistics-trolleys-and-scaffolding, hotel-and-restaurant-supplies, doors, renovation-and-maintenance-works, canopies-and-ceilings, gardens"
  },
  "price_note": {
    "count": 0,
    "ids": ""
  }
}
```

Notes:
- Every unit has a non-empty name in all three languages (0 null names).
- Every unit has a non-null `category_id`, integer `sort`, boolean `active`, and non-empty `tags`.
- `price_note` is omitted for every unit (no public prices or "starting from" text was found).
- `area_m2` is only set where an explicit area exists in the source: `al-d` 52, `al-f` 52, `kl` 29.4.

## Exact nginx location block

```nginx
location ^~ /data/ {
    # Content-Type: application/json; charset=utf-8
    default_type application/json;
    charset utf-8;
    charset_types application/json;

    add_header Cache-Control "public, max-age=300" always;
    add_header Access-Control-Allow-Origin "*" always;
    add_header X-Robots-Tag "noindex" always;

    # Never fall back to index.html for the machine catalog.
    try_files $uri =404;

    access_log off;
}
```

The existing SPA fallback may remain:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## Uncertainties / caveats

1. **Production deploy is pending.** No Netlify credentials/CLI/site link exist in this environment, so the live URL still serves the old SPA HTML. The local static-host simulation and Netlify config review pass.
2. **`dist/sitemap.xml` is empty (pre-existing).** The existing `rollup-plugin-sitemap` receives string routes but expects route objects, so it emits an empty urlset. It therefore contains no `/data/` entries; the catalog build also filters any future `/data/` URL.
3. **`specs` are long-form descriptions.** The source data has no separate structured specification array for most products, so `specs` maps the localized `descriptionKu/Ar/En` fields. Special-work `specs` are their localized feature bullets joined with newlines.
4. **`default_size` is raw dimension text**, not a normalized size object (e.g. `"2 x 1.5"`).
5. **`updated_at` is null for all 55 units** because the source has no per-unit timestamps.
6. **16 artwork services are title-only in the source.** They have no description, images, dimensions or standalone page, so those fields are null/empty. Their source `path` is a home-page modal anchor (`/?artwork=...`), not a standalone page, so `page_url` is null.
7. **Lighting/shelving ids differ from their page slugs**: `lighting-ambient` → `/products/lighting`, `shelves-modular` → `/products/shelves`.
8. **No prices found.** `price_note` is entirely absent rather than guessed.

## Full `units.json`

```json
{
  "schema_version": 1,
  "generated_at": "2026-12-03T20:45:15.820Z",
  "source": "https://antika-factory.netlify.app",
  "categories": [
    {
      "id": "as",
      "name": {
        "ku": "کەپسولەکانی خزمەتگوزاری AS",
        "ar": "كبسولات الخدمات AS",
        "en": "AS Service Capsules"
      },
      "sort": 10
    },
    {
      "id": "am",
      "name": {
        "ku": "کەپسولەکانی ئیش و کاری AM",
        "ar": "كبسولات العمل AM",
        "en": "AM Capsule Series"
      },
      "sort": 20
    },
    {
      "id": "al",
      "name": {
        "ku": "کەپسولەکانی نیشتەجێبوونی AL",
        "ar": "كبسولات السكن AL",
        "en": "AL Residential Capsule Series"
      },
      "sort": 30
    },
    {
      "id": "container-house",
      "name": {
        "ku": "خانووی حاویە",
        "ar": "منزل الحاوية",
        "en": "Container House"
      },
      "sort": 40
    },
    {
      "id": "standard-house",
      "name": {
        "ku": "کابینەی ئاسایی",
        "ar": "الكابينة القياسية",
        "en": "Standard Modular Cabin"
      },
      "sort": 50
    },
    {
      "id": "garden-house",
      "name": {
        "ku": "خانووی باخچە",
        "ar": "منزل الحديقة",
        "en": "Garden House"
      },
      "sort": 60
    },
    {
      "id": "cabin-house",
      "name": {
        "ku": "خانووی کوخ",
        "ar": "منزل الكوخ",
        "en": "Cabin House"
      },
      "sort": 70
    },
    {
      "id": "concrete-house",
      "name": {
        "ku": "خانووی کۆنکریت",
        "ar": "المنزل الخرساني",
        "en": "Concrete House"
      },
      "sort": 80
    },
    {
      "id": "koshk",
      "name": {
        "ku": "کۆشکەکان",
        "ar": "أكشاك KA التجارية",
        "en": "KA Commercial Kiosks"
      },
      "sort": 90
    },
    {
      "id": "lighting",
      "name": {
        "ku": "لایتی ڕووناکی",
        "ar": "الإضاءة",
        "en": "Lighting"
      },
      "sort": 100
    },
    {
      "id": "shelves",
      "name": {
        "ku": "ڕەفەکان",
        "ar": "الرفوف",
        "en": "Shelves"
      },
      "sort": 110
    },
    {
      "id": "special-works",
      "name": {
        "ku": "کارە تایبەتەکانمان",
        "ar": "أعمالنا الخاصة",
        "en": "Our Special Works"
      },
      "sort": 120
    },
    {
      "id": "artworks",
      "name": {
        "ku": "کارە هونەرییەکان",
        "ar": "الأعمال الفنية",
        "en": "Artworks"
      },
      "sort": 130
    }
  ],
  "units": [
    {
      "id": "monitoring-capsule",
      "category_id": "as",
      "name": {
        "ku": "کەپسولی چاودێری",
        "ar": "كبسولة المراقبة",
        "en": "Monitoring Capsule"
      },
      "short_description": {
        "ku": "کەپسولێکی تایبەت بۆ بەکارهێنانی خزمەتگوزاریی چاودێری پڕۆژە بەپێی دیزاین و شوێنی دیاریکراو.",
        "ar": "كبسولة مخصصة لاستخدام خدمات مراقبة المشاريع وفق التصميم والموقع المحدد.",
        "en": "A dedicated capsule for project monitoring services, matched to the designed layout and site."
      },
      "specs": {
        "ku": "کەپسولێکی تایبەت بۆ بەکارهێنانی خزمەتگوزاریی پڕۆژە، بە دیزاینێک کە دەتوانێت بەپێی پێداویستیی شوێن و جۆری بەکارهێنان ڕێکبخرێت.",
        "ar": "كبسولة مخصصة للاستخدام الخدمي في المشاريع، بتصميم يمكن تعديله حسب متطلبات الموقع ونوع الاستخدام.",
        "en": "A dedicated capsule for project service use, designed to adapt to the requirements of the site and the type of operation."
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/watch-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/monitoring-capsule",
      "tags": [
        "as"
      ],
      "active": true,
      "sort": 10,
      "updated_at": null
    },
    {
      "id": "shower-capsule",
      "category_id": "as",
      "name": {
        "ku": "کەپسولی شاوەر(خۆ شووشتن)",
        "ar": "كبسولة الاستحمام",
        "en": "Shower Capsule"
      },
      "short_description": {
        "ku": "کەپسولێکی خزمەتگوزاری بۆ بەشی شاور، بە دیزاینێک کە بەپێی داواکاری پڕۆژە ئامادە دەکرێت.",
        "ar": "كبسولة خدمية لقسم الاستحمام، تُجهّز حسب متطلبات كل مشروع.",
        "en": "A service capsule for shower facilities, prepared to the requirements of each project."
      },
      "specs": {
        "ku": "کەپسولێکی تایبەت بۆ بەکارهێنانی خزمەتگوزاریی پڕۆژە، بە دیزاینێک کە دەتوانێت بەپێی پێداویستیی شوێن و جۆری بەکارهێنان ڕێکبخرێت.",
        "ar": "كبسولة مخصصة للاستخدام الخدمي في المشاريع، بتصميم يمكن تعديله حسب متطلبات الموقع ونوع الاستخدام.",
        "en": "A dedicated capsule for project service use, designed to adapt to the requirements of the site and the type of operation."
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/shower-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/shower-capsule",
      "tags": [
        "as"
      ],
      "active": true,
      "sort": 20,
      "updated_at": null
    },
    {
      "id": "acoustic-capsule",
      "category_id": "as",
      "name": {
        "ku": "کەپسولی بێدەنگ (کاتم الصوت )",
        "ar": "كبسولة عازلة للصوت (كاتم الصوت)",
        "en": "Acoustic Capsule"
      },
      "short_description": {
        "ku": "کەپسولێکی تایبەتی خزمەتگوزاری بە دیزاینی ئارام و کەمکردنەوەی دەنگ بۆ شوێنی کار و پڕۆژە.",
        "ar": "كبسولة خدمية متخصصة بتصميم هادئ يقلل الضوضاء لأماكن العمل والمشاريع.",
        "en": "A specialized service capsule with a quiet design and noise reduction for workplaces and projects."
      },
      "specs": {
        "ku": "کەپسولێکی تایبەت بۆ بەکارهێنانی خزمەتگوزاریی پڕۆژە، بە دیزاینێک کە دەتوانێت بەپێی پێداویستیی شوێن و جۆری بەکارهێنان ڕێکبخرێت.",
        "ar": "كبسولة مخصصة للاستخدام الخدمي في المشاريع، بتصميم يمكن تعديله حسب متطلبات الموقع ونوع الاستخدام.",
        "en": "A dedicated capsule for project service use, designed to adapt to the requirements of the site and the type of operation."
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/silent-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/acoustic-capsule",
      "tags": [
        "as"
      ],
      "active": true,
      "sort": 30,
      "updated_at": null
    },
    {
      "id": "air-smoke-exchange-capsule",
      "category_id": "as",
      "name": {
        "ku": "کەپسولی ئاڵوگۆڕی هەوا و دووکەڵ",
        "ar": "كبسولة تبادل الهواء والدخان",
        "en": "Air & Smoke Exchange Capsule"
      },
      "short_description": {
        "ku": "کەپسولێکی خزمەتگوزاری بۆ بەڕێوەبردنی هەواگۆڕکێ بەپێی دیزاینی شوێن و پڕۆژەکە.",
        "ar": "كبسولة خدمية لإدارة تبادل الهواء وفق تصميم الموقع والمشروع.",
        "en": "A service capsule for managed air exchange, matched to the design of the site and the project."
      },
      "specs": {
        "ku": "کەپسولێکی تایبەت بۆ بەکارهێنانی خزمەتگوزاریی پڕۆژە، بە دیزاینێک کە دەتوانێت بەپێی پێداویستیی شوێن و جۆری بەکارهێنان ڕێکبخرێت.",
        "ar": "كبسولة مخصصة للاستخدام الخدمي في المشاريع، بتصميم يمكن تعديله حسب متطلبات الموقع ونوع الاستخدام.",
        "en": "A dedicated capsule for project service use, designed to adapt to the requirements of the site and the type of operation."
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/air-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/air-smoke-exchange-capsule",
      "tags": [
        "as"
      ],
      "active": true,
      "sort": 40,
      "updated_at": null
    },
    {
      "id": "sterilization-room-capsule",
      "category_id": "as",
      "name": {
        "ku": "کەپسولی ژووری تەعقیم",
        "ar": "كبسولة غرفة التعقيم",
        "en": "Sterilization Room Capsule"
      },
      "short_description": {
        "ku": "کەپسولێکی خزمەتگوزاری بۆ فەزای تەعقیم، بە دیزاینێک کە دەتوانێت بەپێی پێداویستی ڕێکبخرێت.",
        "ar": "كبسولة خدمية لمساحات التعقيم، قابلة للتعديل حسب متطلبات المشروع.",
        "en": "A service capsule for sterilization spaces, adjustable to the project's requirements."
      },
      "specs": {
        "ku": "کەپسولێکی تایبەت بۆ بەکارهێنانی خزمەتگوزاریی پڕۆژە، بە دیزاینێک کە دەتوانێت بەپێی پێداویستیی شوێن و جۆری بەکارهێنان ڕێکبخرێت.",
        "ar": "كبسولة مخصصة للاستخدام الخدمي في المشاريع، بتصميم يمكن تعديله حسب متطلبات الموقع ونوع الاستخدام.",
        "en": "A dedicated capsule for project service use, designed to adapt to the requirements of the site and the type of operation."
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/med-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/sterilization-room-capsule",
      "tags": [
        "as"
      ],
      "active": true,
      "sort": 50,
      "updated_at": null
    },
    {
      "id": "am-32",
      "category_id": "am",
      "name": {
        "ku": "کەپسولی AM 32",
        "ar": "كبسولة AM 32",
        "en": "AM 32 Capsule"
      },
      "short_description": {
        "ku": "مۆدێلی AM 32 لە زنجیرەی کەپسولەکانی AM بە پێوانەی 2 × 1.5 م.",
        "ar": "موديل AM 32 من سلسلة كبسولات AM بأبعاد 2 × 1.5 م.",
        "en": "The AM 32 model from the AM capsule series, with 2 × 1.5 m dimensions."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "2 × 1.5",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-32.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/am-32",
      "tags": [
        "am"
      ],
      "active": true,
      "sort": 60,
      "updated_at": null
    },
    {
      "id": "am-34",
      "category_id": "am",
      "name": {
        "ku": "کەپسولی AM 34",
        "ar": "كبسولة AM 34",
        "en": "AM 34 Capsule"
      },
      "short_description": {
        "ku": "مۆدێلی AM 34 لە زنجیرەی کەپسولەکانی AM بە پێوانەی 2 × 2 م.",
        "ar": "موديل AM 34 من سلسلة كبسولات AM بأبعاد 2 × 2 م.",
        "en": "The AM 34 model from the AM capsule series, with 2 × 2 m dimensions."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "2 × 2",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-34-2.webp",
      "gallery": [
        "https://antika-factory.netlify.app/images/am-34-3.webp",
        "https://antika-factory.netlify.app/images/am-34.webp"
      ],
      "page_url": "https://antika-factory.netlify.app/products/am-34",
      "tags": [
        "am"
      ],
      "active": true,
      "sort": 70,
      "updated_at": null
    },
    {
      "id": "am-36",
      "category_id": "am",
      "name": {
        "ku": "کەپسولی AM 36",
        "ar": "كبسولة AM 36",
        "en": "AM 36 Capsule"
      },
      "short_description": {
        "ku": "مۆدێلی AM 36 لە زنجیرەی کەپسولەکانی AM بە پێوانەی 3 × 2 م.",
        "ar": "موديل AM 36 من سلسلة كبسولات AM بأبعاد 3 × 2 م.",
        "en": "The AM 36 model from the AM capsule series, with 3 × 2 m dimensions."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "3 × 2",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-36.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/am-36",
      "tags": [
        "am"
      ],
      "active": true,
      "sort": 80,
      "updated_at": null
    },
    {
      "id": "am-38",
      "category_id": "am",
      "name": {
        "ku": "کەپسولی AM 38",
        "ar": "كبسولة AM 38",
        "en": "AM 38 Capsule"
      },
      "short_description": {
        "ku": "مۆدێلی AM 38 لە زنجیرەی کەپسولەکانی AM بە پێوانەی 2.5 × 2.5 م.",
        "ar": "موديل AM 38 من سلسلة كبسولات AM بأبعاد 2.5 × 2.5 م.",
        "en": "The AM 38 model from the AM capsule series, with 2.5 × 2.5 m dimensions."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "2.5 × 2.5",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-38.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/am-38",
      "tags": [
        "am"
      ],
      "active": true,
      "sort": 90,
      "updated_at": null
    },
    {
      "id": "am-40",
      "category_id": "am",
      "name": {
        "ku": "کەپسولی AM 40",
        "ar": "كبسولة AM 40",
        "en": "AM 40 Capsule"
      },
      "short_description": {
        "ku": "مۆدێلی AM 40 لە زنجیرەی کەپسولەکانی AM بە پێوانەی 3 × 3 م.",
        "ar": "موديل AM 40 من سلسلة كبسولات AM بأبعاد 3 × 3 م.",
        "en": "The AM 40 model from the AM capsule series, with 3 × 3 m dimensions."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "3 × 3",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-40-2.webp",
      "gallery": [
        "https://antika-factory.netlify.app/images/am-40-3.webp",
        "https://antika-factory.netlify.app/images/am-40-4.webp",
        "https://antika-factory.netlify.app/images/am-40.webp"
      ],
      "page_url": "https://antika-factory.netlify.app/products/am-40",
      "tags": [
        "am"
      ],
      "active": true,
      "sort": 100,
      "updated_at": null
    },
    {
      "id": "al-2",
      "category_id": "al",
      "name": {
        "ku": "AL • 2 - Casule",
        "ar": "كبسولة أبل AL 2",
        "en": "AL 2 Apple Capsule"
      },
      "short_description": {
        "ku": "AL 2 لە زنجیرەی کەپسولەکانی نیشتەجێبوونی ئەپڵ لە ئەنتیکا فاکتۆری.",
        "ar": "AL 2 من سلسلة كبسولات السكن أبل في مصنع أنتيكا.",
        "en": "AL 2 from the Apple residential capsule series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "6 × 3",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/al-2.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/al-2",
      "tags": [
        "al"
      ],
      "active": true,
      "sort": 110,
      "updated_at": null
    },
    {
      "id": "al-4",
      "category_id": "al",
      "name": {
        "ku": "AL • 4 - Casule",
        "ar": "كبسولة أبل AL 4",
        "en": "AL 4 Apple Capsule"
      },
      "short_description": {
        "ku": "AL 4 لە زنجیرەی کەپسولەکانی نیشتەجێبوونی ئەپڵ لە ئەنتیکا فاکتۆری.",
        "ar": "AL 4 من سلسلة كبسولات السكن أبل في مصنع أنتيكا.",
        "en": "AL 4 from the Apple residential capsule series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "8.5 × 3.2",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/al-4.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/al-4",
      "tags": [
        "al"
      ],
      "active": true,
      "sort": 120,
      "updated_at": null
    },
    {
      "id": "al-6",
      "category_id": "al",
      "name": {
        "ku": "AL • 6 - Casule",
        "ar": "كبسولة أبل AL 6",
        "en": "AL 6 Apple Capsule"
      },
      "short_description": {
        "ku": "AL 6 لە زنجیرەی کەپسولەکانی نیشتەجێبوونی ئەپڵ لە ئەنتیکا فاکتۆری.",
        "ar": "AL 6 من سلسلة كبسولات السكن أبل في مصنع أنتيكا.",
        "en": "AL 6 from the Apple residential capsule series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "9.5 × 3.5",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/al-6.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/al-6",
      "tags": [
        "al"
      ],
      "active": true,
      "sort": 130,
      "updated_at": null
    },
    {
      "id": "al-8",
      "category_id": "al",
      "name": {
        "ku": "AL • 8 - Casule",
        "ar": "كبسولة أبل AL 8",
        "en": "AL 8 Apple Capsule"
      },
      "short_description": {
        "ku": "AL 8 لە زنجیرەی کەپسولەکانی نیشتەجێبوونی ئەپڵ لە ئەنتیکا فاکتۆری.",
        "ar": "AL 8 من سلسلة كبسولات السكن أبل في مصنع أنتيكا.",
        "en": "AL 8 from the Apple residential capsule series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "11.5 × 3",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/al-8.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/al-8",
      "tags": [
        "al"
      ],
      "active": true,
      "sort": 140,
      "updated_at": null
    },
    {
      "id": "al-d",
      "category_id": "al",
      "name": {
        "ku": "کەپسولی ئەپڵی دوو پارچە AL · D",
        "ar": "كبسولة أبل من قطعتين AL · D",
        "en": "AL · D Two-Piece Apple Capsule"
      },
      "short_description": {
        "ku": "کەپسولی ئەپڵی دوو پارچە مۆدێلی AL جۆری D بە ڕووبەری گشتی 52m² لە ئەنتیکا فاکتۆری.",
        "ar": "كبسولة أبل من قطعتين موديل AL نوع D بمساحة إجمالية 52m² في مصنع أنتيكا.",
        "en": "The AL·D two-piece Apple capsule with a total area of 52 m², at Antika Factory."
      },
      "specs": {
        "ku": "کەپسولی نیشتەجێبوونی ئەپڵی دوو پارچە (مۆدێلی AL جۆری D)، دروستکراو بە پێوانەی 11.5 × 4.40 × 2.45 مەتر و ڕووبەری گشتی 52m² بۆ شوێنی نیشتەجێبوون، باخچە، ڤێلا و پڕۆژەی تایبەت بە بەرزترین ستانداردی کارگەی ئەنتیکا.",
        "ar": "كبسولة السكن أبل من قطعتين (موديل AL نوع D)، مصنوعة بأبعاد 11.5 × 4.40 × 2.45 متر وبمساحة إجمالية 52m² لمواقع السكن والحدائق والفلل والمشاريع الخاصة، وفق أعلى معايير مصنع أنتيكا.",
        "en": "The two-piece Apple residential capsule (model AL, type D), built at 11.5 × 4.40 × 2.45 m with a total area of 52 m² for residential sites, gardens, villas and private projects, to Antika Factory's highest standard."
      },
      "default_size": "11.5 × 4.40 × 2.45",
      "area_m2": 52,
      "image_url": "https://antika-factory.netlify.app/images/al-d.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/al-d",
      "tags": [
        "al"
      ],
      "active": true,
      "sort": 150,
      "updated_at": null
    },
    {
      "id": "al-f",
      "category_id": "al",
      "name": {
        "ku": "ئەپڵی دووقات AL · F",
        "ar": "أبل بطابقين",
        "en": "Apple Two-Level Model (AL.F)"
      },
      "short_description": {
        "ku": "ئەپڵی طابق مۆدێلی AL.F بە ڕووبەری ڕاگەیەنراوی 52m² لە ئەنتیکا فاکتۆری.",
        "ar": "موديل أبل بطابقين AL.F بمساحة معلنة 52m² في مصنع أنتيكا.",
        "en": "The two-level Apple AL.F model with a published area of 52 m², at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "11.5 × 2.20 × 2.45",
      "area_m2": 52,
      "image_url": "https://antika-factory.netlify.app/images/apple-cabin-2qat.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/al-f",
      "tags": [
        "al"
      ],
      "active": true,
      "sort": 160,
      "updated_at": null
    },
    {
      "id": "cl",
      "category_id": "container-house",
      "name": {
        "ku": "خانووی حاویە",
        "ar": "منزل الحاوية",
        "en": "Container House"
      },
      "short_description": {
        "ku": "خانووی حاویە مۆدێلی بە پێوانەی ڕاگەیەنراوی 590 × 3 × 280.",
        "ar": "منزل الحاوية بمقاساته المعلنة 590 × 3 × 280.",
        "en": "The Container House model at its published dimensions of 590 × 3 × 280."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "590 × 3 × 280",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/container-cabin-2.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/cl",
      "tags": [
        "container-house"
      ],
      "active": true,
      "sort": 170,
      "updated_at": null
    },
    {
      "id": "zl",
      "category_id": "standard-house",
      "name": {
        "ku": "کابینەی ئاسایی",
        "ar": "الكابينة القياسية",
        "en": "Standard Modular Cabin"
      },
      "short_description": {
        "ku": "کابینەی ئاسایی بە پێوانەی ڕاگەیەنراوی 5800 × 2480 × 2530.",
        "ar": "الكابينة القياسية بمقاساتها المعلنة 5800 × 2480 × 2530.",
        "en": "The Standard Cabin at its published dimensions of 5800 × 2480 × 2530."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "5800 × 2480 × 2530",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/house-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/zl",
      "tags": [
        "standard-house",
        "coming-soon"
      ],
      "active": true,
      "sort": 180,
      "updated_at": null
    },
    {
      "id": "pl",
      "category_id": "garden-house",
      "name": {
        "ku": "خانووی باخچە",
        "ar": "منزل الحديقة",
        "en": "Garden House"
      },
      "short_description": {
        "ku": "خانوویەکی مۆدولار بۆ بەکارهێنانی تایبەت و پڕۆژەیی، بە پێی دیزاین و پێداویستیی کڕیار.",
        "ar": "منزل معياري للاستخدام الخاص والمشاريع، وفق تصميم العميل ومتطلباته.",
        "en": "A modular house for private and project use, built to the client's design and requirements."
      },
      "specs": {
        "ku": "خانوویەکی مۆدولار بۆ بەکارهێنانی تایبەت و پڕۆژەیی، بە پێی دیزاین و پێداویستیی کڕیار.",
        "ar": "منزل معياري للاستخدام الخاص والمشاريع، وفق تصميم العميل ومتطلباته.",
        "en": "A modular house for private and project use, designed around the client's layout and requirements."
      },
      "default_size": "6000 × 3000 × 2500",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/baxcha-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/pl",
      "tags": [
        "garden-house",
        "coming-soon"
      ],
      "active": true,
      "sort": 190,
      "updated_at": null
    },
    {
      "id": "kl",
      "category_id": "cabin-house",
      "name": {
        "ku": "خانووی کوخ(دوو قات)",
        "ar": "منزل الكوخ (طابقان)",
        "en": "Cabin House(Two-Level)"
      },
      "short_description": {
        "ku": "خانووی کوخی دوو قات مۆدێلی بە ڕووبەری ڕاگەیەنراوی 29.4m².",
        "ar": "منزل الكوخ بطابقين بمساحة معلنة 29.4m².",
        "en": "The two-level Cabin House model with a published area of 29.4 m²."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": "7500 × 3000 × 4600",
      "area_m2": 29.4,
      "image_url": "https://antika-factory.netlify.app/images/kux-cabin.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/kl",
      "tags": [
        "cabin-house",
        "coming-soon"
      ],
      "active": true,
      "sort": 200,
      "updated_at": null
    },
    {
      "id": "concrete-house-model",
      "category_id": "concrete-house",
      "name": {
        "ku": "خانووی کۆنکریت",
        "ar": "المنزل الخرساني",
        "en": "Concrete House"
      },
      "short_description": {
        "ku": "خانووی کۆنکریتی مۆدولاری نوێ بە دیزاینی ئەندازیاری و بنیادی بەهێز لە کارگەی ئەنتیکا.",
        "ar": "منزل خرساني معياري حديث بتصميم هندسي وأساس متين من مصنع أنتيكا.",
        "en": "A modern modular concrete house with an engineered design and a solid foundation at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/concreate-house.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/concrete-house-model",
      "tags": [
        "concrete-house",
        "coming-soon"
      ],
      "active": true,
      "sort": 210,
      "updated_at": null
    },
    {
      "id": "ka-b",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی KA · B",
        "ar": "كشك KA · B",
        "en": "KA·B Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی KA · B لە زنجیرەی کۆشکەکانی KA لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري KA · B من سلسلة أكشاك KA في مصنع أنتيكا.",
        "en": "The KA · B commercial kiosk from the KA kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/ka-b.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/ka-b",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 220,
      "updated_at": null
    },
    {
      "id": "ka-p",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی KA · P",
        "ar": "كشك KA · P",
        "en": "KA·P Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی KA · P لە زنجیرەی کۆشکەکانی KA لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري KA · P من سلسلة أكشاك KA في مصنع أنتيكا.",
        "en": "The KA · P commercial kiosk from the KA kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/ka-p.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/ka-p",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 230,
      "updated_at": null
    },
    {
      "id": "ka-g",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی KA · G",
        "ar": "كشك KA · G",
        "en": "KA·G Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی KA · G لە زنجیرەی کۆشکەکانی KA لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري KA · G من سلسلة أكشاك KA في مصنع أنتيكا.",
        "en": "The KA · G commercial kiosk from the KA kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/ka-g.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/ka-g",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 240,
      "updated_at": null
    },
    {
      "id": "ka-a",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی KA · A",
        "ar": "كشك KA · A",
        "en": "KA·A Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی KA · A لە زنجیرەی کۆشکەکانی KA لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري KA · A من سلسلة أكشاك KA في مصنع أنتيكا.",
        "en": "The KA · A commercial kiosk from the KA kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-a.webp",
      "gallery": [
        "https://antika-factory.netlify.app/images/ka-a.webp"
      ],
      "page_url": "https://antika-factory.netlify.app/products/ka-a",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 250,
      "updated_at": null
    },
    {
      "id": "am-a2",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی AM • A2",
        "ar": "كشك AM • A2",
        "en": "AM.A2 Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی AM • A2 لە زنجیرەی کۆشکەکانی AM لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري AM • A2 من سلسلة أكشاك AM في مصنع أنتيكا.",
        "en": "The AM • A2 commercial kiosk from the AM kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-a2.webp",
      "gallery": [
        "https://antika-factory.netlify.app/images/am-a2-2.webp"
      ],
      "page_url": "https://antika-factory.netlify.app/products/am-a2",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 260,
      "updated_at": null
    },
    {
      "id": "am-m",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی AM • M",
        "ar": "كشك AM • M",
        "en": "AM.M Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی AM • M لە زنجیرەی کۆشکەکانی AM لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري AM • M من سلسلة أكشاك AM في مصنع أنتيكا.",
        "en": "The AM • M commercial kiosk from the AM kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-m.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/am-m",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 270,
      "updated_at": null
    },
    {
      "id": "am-h",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی AM • H",
        "ar": "كشك AM • H",
        "en": "AM.H Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی AM • H لە زنجیرەی کۆشکەکانی AM لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري AM • H من سلسلة أكشاك AM في مصنع أنتيكا.",
        "en": "The AM • H commercial kiosk from the AM kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-h.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/am-h",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 280,
      "updated_at": null
    },
    {
      "id": "am-s",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی AM • S",
        "ar": "كشك AM • S",
        "en": "AM.S Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی AM • S لە زنجیرەی کۆشکەکانی AM لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري AM • S من سلسلة أكشاك AM في مصنع أنتيكا.",
        "en": "The AM • S commercial kiosk from the AM kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-s.webp",
      "gallery": [
        "https://antika-factory.netlify.app/images/am-s-2.webp"
      ],
      "page_url": "https://antika-factory.netlify.app/products/am-s",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 290,
      "updated_at": null
    },
    {
      "id": "am-k",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی AM • K",
        "ar": "كشك AM • K",
        "en": "AM.K Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی AM • K لە زنجیرەی کۆشکەکانی AM لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري AM • K من سلسلة أكشاك AM في مصنع أنتيكا.",
        "en": "The AM • K commercial kiosk from the AM kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-k.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/am-k",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 300,
      "updated_at": null
    },
    {
      "id": "am-r",
      "category_id": "koshk",
      "name": {
        "ku": "کۆشکی AM • R",
        "ar": "كشك AM • R",
        "en": "AM.R Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی بازرگانی AM • R لە زنجیرەی کۆشکەکانی AM لە ئەنتیکا فاکتۆری.",
        "ar": "كشك تجاري AM • R من سلسلة أكشاك AM في مصنع أنتيكا.",
        "en": "The AM • R commercial kiosk from the AM kiosk series at Antika Factory."
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/am-r.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/am-r",
      "tags": [
        "koshk"
      ],
      "active": true,
      "sort": 310,
      "updated_at": null
    },
    {
      "id": "lighting-ambient",
      "category_id": "lighting",
      "name": {
        "ku": "لایتی ڕووناکی هونەری",
        "ar": "إضاءة فنية",
        "en": "Artistic Ambient Lighting"
      },
      "short_description": {
        "ku": "تێکەڵەیەک لە جوانیی سروشت و دیزاینی مۆدێرن بە شێوەیەکی بێهاوتا لە دار و کانزا.",
        "ar": "مزيج فريد من جمال الطبيعة والتصميم العصري في الخشب والمعدن.",
        "en": "A unique blend of natural beauty and modern design in wood and metal."
      },
      "specs": {
        "ku": "دیزاین و دروستکردنی لایتی ڕووناکی مۆدێرن و هونەری لە کارگەی ئەنتیکا بە ستانداردی بەرز بۆ ناوماڵ، کافێ، ئۆفیس و شوێنە تایبەتەکان.",
        "ar": "تصميم وتصنيع إضاءة عصرية وفنية في مصنع أنتيكا بمعايير عالية للمنازل والمقاهي والمكاتب والأماكن الخاصة.",
        "en": "Design and production of modern, artistic ambient lighting at Antika Factory to a high standard for homes, cafés, offices and dedicated spaces."
      },
      "default_size": "بەپێی داواکاری کڕیار",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/work-lighting.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/lighting",
      "tags": [
        "lighting"
      ],
      "active": true,
      "sort": 320,
      "updated_at": null
    },
    {
      "id": "shelves-modular",
      "category_id": "shelves",
      "name": {
        "ku": "ڕەفەی ئەندازیاری و مۆدێرن",
        "ar": "رفوف هندسية عصرية",
        "en": "Modern Engineering Shelves"
      },
      "short_description": {
        "ku": "ڕێکخستنێکی نموونەیی و پێدانی جوانییەکی تایبەت لە پۆڵا و ئاسن و دار.",
        "ar": "تنظيم مثالي وطابع مميز من الفولاذ والحديد والخشب.",
        "en": "Exemplary organization with a distinct character in steel, iron and wood."
      },
      "specs": {
        "ku": "دیزاین و دروستکردنی ڕەفەی ئەندازیاری و مۆدێرن بە کوالێتی باڵا بۆ ناوماڵ، کارگە، مارکێت و ئۆفیس.",
        "ar": "تصميم وتصنيع رفوف هندسية عصرية بجودة عالية للمنازل والمعامل والأسواق والمكاتب.",
        "en": "Design and production of modern engineering shelves to a high quality standard for homes, factories, markets and offices."
      },
      "default_size": "بەپێی پێوانەی شوێنەکەت",
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/work-shelves.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/products/shelves",
      "tags": [
        "shelves"
      ],
      "active": true,
      "sort": 330,
      "updated_at": null
    },
    {
      "id": "commercial-kiosks",
      "category_id": "special-works",
      "name": {
        "ku": "کۆشکی بازرگانی",
        "ar": "الكشك التجاري",
        "en": "Commercial Kiosk"
      },
      "short_description": {
        "ku": "کۆشکی مۆدێرن بۆ خاڵەکانی فرۆشتن، شوێنی بلیت بڕین، دوکانی بچووک، یان دوکانی گەڕۆک(گواستراوە) دیزاین کراوە تا بزنسەکەت لە بازاڕدا دەستبەجێ دیار و جیاواز بێت",
        "ar": "كشك عصري مصمَّم لنقاط البيع، وشبابيك بيع التذاكر، والمتاجر الصغيرة، أو المتاجر المتنقلة (القابلة للنقل) — ليبرز نشاطك التجاري فوراً وبشكل مميز في السوق.",
        "en": "A modern kiosk designed for points of sale, ticket counters, small shops or mobile (transportable) retail — so your business stands out instantly in the market."
      },
      "specs": {
        "ku": "دیزاینێکی کراوە بە ڕووی کڕیاردا لەگەڵ شووشەی بەهێز و پارێزراو\nشوێنی تایبەت بۆ دانانی لۆگۆ، تابلۆی ڕووناکی، و بڕاندینگی کۆمپانیا\nسیستەمی قوفڵ و پاراستنی بەهێز بۆ کەلوپەلەکانی ناوەوە",
        "ar": "تصميم مفتوح يواجه الزبائن مع زجاج قوي ومحمي\nمساحة مخصصة لوضع الشعار ولوحة إضاءة وهوية الشركة\nنظام قفل وحماية قوي للمعدات الداخلية",
        "en": "An open design facing customers with strong, protected glazing\nDedicated space for your logo, light box and company branding\nA robust lock and security system for the equipment inside"
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/Commercial-Kiosks.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/?work=commercial-kiosks#special-works",
      "tags": [
        "special-works",
        "commercial-kiosks"
      ],
      "active": true,
      "sort": 340,
      "updated_at": null
    },
    {
      "id": "office-seating",
      "category_id": "special-works",
      "name": {
        "ku": "ئۆفیس و شوێنی دانیشتنی تایبەت",
        "ar": "مكتب ومساحة جلوس خاصة",
        "en": "Office & Private Seating Space"
      },
      "short_description": {
        "ku": "کەپسولی فرە-مەبەست بۆ دروستکردنی شوێنێکی کاری سەربەخۆ لە حەوشەی ماڵەکەت، یان وەک ژوورێکی کۆڕ و کۆبوونەوەی مۆدێرن بۆ کۆمپانیا و شوێنە بازرگانییەکان",
        "ar": "كبسولة متعددة الاستخدامات لإنشاء مساحة عمل مستقلة في حديقة منزلك، أو كقاعة اجتماعات عصرية للشركات والأماكن التجارية.",
        "en": "A multi-purpose capsule for creating an independent workspace in your yard, or a modern meeting room for companies and commercial spaces."
      },
      "specs": {
        "ku": "عەزلی دەنگی بەهێز (Acoustic Insulation) بۆ دەستەبەرکردنی بێدەنگی و تەرکیزی بەرز\nدیکۆر و ڕووناکی مۆدێرن لەگەڵ شوێنی پێویست بۆ مێز و کەلوپەلی ئۆفیس\nمۆدێلی گۆڕاو بەپێی حەز و پێداویستییەکانی موشتەری",
        "ar": "عزل صوتي قوي (Acoustic Insulation) لتوفير الهدوء والتركيز العالي\nديكور وإضاءة عصرية مع مساحة كافية للمكتب ومعدات العمل\nنموذج قابل للتغيير بحسب رغبة العميل واحتياجاته",
        "en": "Strong acoustic insulation for silence and deep focus\nModern decor and lighting with space for desks and office equipment\nA layout customizable to the client's taste and needs"
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/Office-seating.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/?work=office-seating#special-works",
      "tags": [
        "special-works",
        "office-seating"
      ],
      "active": true,
      "sort": 350,
      "updated_at": null
    },
    {
      "id": "resort-housing",
      "category_id": "special-works",
      "name": {
        "ku": "خانوو و شوێنی مانەوەی گەشتیاری",
        "ar": "إسكان المنتجعات والإقامات السياحية",
        "en": "Resort Housing & Tourist Stays"
      },
      "short_description": {
        "ku": "چارەسەرێکی تەلارسازیی هاوچەرخ بۆ گوندە گەشتیارییەکان، هاوینە هەوارەکان، و ناوچە شاخاوییەکان. ئەم کەپسولانە بە تایبەت دیزاین کراون بۆ ئەوەی ببنە شوێنێکی ئاسوودەی مانەوەی گەشتیاران لەسەختترین دۆخەکانی کەش و هەوادا",
        "ar": "حل معماري معاصر للقرى السياحية والمصايف والمناطق الجبلية. صُممت هذه الكبسولات خصيصاً لتكون مكاناً مريحاً لإقامة السياح في أقسى الظروف الجوية.",
        "en": "A contemporary architectural solution for tourist villages, summer resorts and mountain areas. These capsules are designed to give guests a comfortable stay in the harshest weather conditions."
      },
      "specs": {
        "ku": "عەزلی گەرمی و سەرمای بەهێز بۆ بەرگەگرتنی بەفر، بارانی بەخوڕ و پلەی گەرمیی بەرز\nپەنجەرەی شووشەیی دەبڵ (Double Glazed)ی پانۆڕامی بۆ بینینی دیمەنە سروشتییەکان\nپێکهاتەی دژە ڕزین و دژە ژەنگ بۆ بەکارهێنانی درێژخایەن لە سروشتدا",
        "ar": "عزل حراري وبردي قوي لتحمّل الثلوج والأمطار الغزيرة ودرجات الحرارة المرتفعة\nنوافذ زجاجية مزدوجة (Double Glazed) بانورامية لمشاهدة المناظر الطبيعية\nهيكل مقاوم للتآكل والصدأ للاستخدام الطويل في الطبيعة",
        "en": "Strong thermal insulation against snow, heavy rain and high temperatures\nPanoramic double-glazed windows for viewing natural scenery\nAnti-corrosion, rust-proof structure for long-term outdoor use"
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/Resort%20Housing.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/?work=resort-housing#special-works",
      "tags": [
        "special-works",
        "resort-housing"
      ],
      "active": true,
      "sort": 360,
      "updated_at": null
    },
    {
      "id": "work-camps",
      "category_id": "special-works",
      "name": {
        "ku": "کەمپی کار و پڕۆژەکان",
        "ar": "مخيمات العمل ومواقع المشاريع",
        "en": "Work Camps & Project Sites"
      },
      "short_description": {
        "ku": "یەکەی کاری خێرا و ئامادەکراو بۆ کۆمپانیاکانی بیناسازی، نەوت، و بەڵێندەرایەتی. چارەسەرێکی خێرا دەبەخشێت بۆ نیشتەجێکردنی کارمەند و ئەندازیاران لە شوێنی کارکردندا",
        "ar": "وحدة عمل سريعة وجاهزة للاستخدام لشركات البناء والنفط والمقاولات. توفّر حلاً سريعاً لإسكان الموظفين والمهندسين في موقع العمل.",
        "en": "A fast, ready-to-use work unit for construction, oil and contracting companies. It provides a quick solution for housing employees and engineers on site."
      },
      "specs": {
        "ku": "پێکهاتەی ئاسنی بەهێز بۆ بەرگەگرتنی کارکردنی سەختی مەیدانی\nتوانای هەڵگرتن و گوواستنەوەی ئاسان بە فۆڕکلیفت یان کرێن بۆ پڕۆژەی تر",
        "ar": "هيكل فولاذي قوي لتحمّل ظروف العمل الميداني القاسية\nإمكانية الرفع والنقل بسهولة بواسطة الرافعة الشوكية أو الرافعة إلى مشروع آخر",
        "en": "A strong steel structure for tough on-site conditions\nEasy lifting and transport by forklift or crane to another project"
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/Site-Accommodation.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/?work=work-camps#special-works",
      "tags": [
        "special-works",
        "work-camps"
      ],
      "active": true,
      "sort": 370,
      "updated_at": null
    },
    {
      "id": "food-trucks",
      "category_id": "special-works",
      "name": {
        "ku": "عارەبانە و کۆشکی خواردەمەنی",
        "ar": "عربات وأكشاك الطعام",
        "en": "Food Trucks & Kiosks"
      },
      "short_description": {
        "ku": "عەرەبانە و کۆشکی ئامادەکردنی خواردن و خواردنەوە بە قەبارەی جیاواز، دیزاینکراوە بۆ دەستپێکردنی پڕۆژەی خواردەمەنی بە شێوازێکی زۆر سەرنجڕاکێش و مۆدێرن",
        "ar": "عربات وأكشاك لتحضير الطعام والمشروبات بأحجام مختلفة، صُممت لبدء مشروعك الغذائي بأسلوب جذاب وعصري للغاية.",
        "en": "Food and beverage preparation trucks and kiosks in various sizes, designed to launch your food project in a highly attractive, modern way."
      },
      "specs": {
        "ku": "دروستکردنی ڕووی ناوەوە بە ئینۆکس (Stainless Steel)ی دژە ژەنگ و ئاسان بۆ پاککردنەوە\nداڕشتنی شوێنی تایبەت بۆ ئامێرەکان (ساردکەرەوە، بارێستا، گریڵ) و تۆڕی ئاوی پاک و ئاوەڕۆ\nپەنجەرەی گونجاو (Serving Window) بۆ پێشکەشکردنی بەرهەمەکان بە کڕیاران",
        "ar": "تصميم داخلي من الستانلس ستيل (Stainless Steel) المقاوم للصدأ وسهل التنظيف\nتجهيز مساحات مخصصة للمعدات (ثلاجة، ماكينة قهوة، شواية) مع شبكة مياه نظيفة وصرف\nنافذة تقديم مناسبة (Serving Window) لتقديم المنتجات للزبائن",
        "en": "Stainless-steel interior, rust-proof and easy to clean\nDedicated fittings for equipment (fridge, barista, grill) plus clean water and drainage\nA serving window suited to handing products to customers"
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/Food-Trucks.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/?work=food-trucks#special-works",
      "tags": [
        "special-works",
        "food-trucks"
      ],
      "active": true,
      "sort": 380,
      "updated_at": null
    },
    {
      "id": "tiny-house",
      "category_id": "special-works",
      "name": {
        "ku": "یەکەی نیشتەجێبوونی بچووک",
        "ar": "وحدة سكنية صغيرة",
        "en": "Small Residential Unit"
      },
      "short_description": {
        "ku": "یەکەیەکی نیشتەجێبوونی تەواو گونجاو بە قەبارەیەکی بچووک بۆ ئەوانەی دەیانەوێت ماڵێکی بچووک و سەربەخۆ لەسەر زەوی خۆیان یان لەناو سروشت، باخ، مەزرەعە بەپێی بەرزترین ستانداردەکانی ژیان دروست بکەن",
        "ar": "وحدة سكنية كاملة بحجم صغير تناسب من يريد منزلاً صغيراً ومستقلاً على أرضه أو وسط الطبيعة، أو حديقة، أو مزرعة، وفق أعلى معايير المعيشة.",
        "en": "A complete residential unit suited to a compact size — for those who want a small, independent home on their own land or in nature, a garden or a farm, built to the highest living standards."
      },
      "specs": {
        "ku": "دیزاینی مۆدێرنی ناوەوە (ژووری نووستن، چێشتخانە، و حەمام/توالێت)\nبەکارهێنانی مەواددی دۆستی ژینگە و نەهێشتنی بەفیڕۆچوونی وزە (ساردکەرەوە و گەرمکەرەوە)\nتێکهەڵکێشکردنی سیستەمی ڕووناکی سروشتی لە ڕێگەی شووشەی ژیرەوە",
        "ar": "تصميم داخلي عصري (غرفة نوم، مطبخ، وحمام/دورة مياه)\nاستخدام مواد صديقة للبيئة ومنع هدر الطاقة (تبريد وتدفئة)\nدمج الإضاءة الطبيعية من خلال الزجاج الذكي",
        "en": "Modern interior design (bedroom, kitchen, and bathroom/WC)\nEco-friendly materials that prevent energy waste (cooling and heating)\nNatural lighting integrated through smart glazing"
      },
      "default_size": null,
      "area_m2": null,
      "image_url": "https://antika-factory.netlify.app/images/Tiny-House.webp",
      "gallery": [],
      "page_url": "https://antika-factory.netlify.app/?work=tiny-house#special-works",
      "tags": [
        "special-works",
        "tiny-house"
      ],
      "active": true,
      "sort": 390,
      "updated_at": null
    },
    {
      "id": "cooling-systems",
      "category_id": "artworks",
      "name": {
        "ku": "سیستەمەکانی ساردکردنەوە",
        "ar": "أنظمة التبريد",
        "en": "Cooling Systems"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "cooling-systems"
      ],
      "active": true,
      "sort": 400,
      "updated_at": null
    },
    {
      "id": "wood-works",
      "category_id": "artworks",
      "name": {
        "ku": "کارە دارینەکان",
        "ar": "الأعمال الخشبية",
        "en": "Woodworks"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "wood-works"
      ],
      "active": true,
      "sort": 410,
      "updated_at": null
    },
    {
      "id": "metal-works",
      "category_id": "artworks",
      "name": {
        "ku": "کارە ئاسنینەکان",
        "ar": "الأعمال المعدنية",
        "en": "Metalworks"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "metal-works"
      ],
      "active": true,
      "sort": 420,
      "updated_at": null
    },
    {
      "id": "conference-hall-equipment",
      "category_id": "artworks",
      "name": {
        "ku": "ئامێرەکانی هۆڵی کۆبوونەوە",
        "ar": "تجهيزات قاعات المؤتمرات",
        "en": "Conference Hall Equipment"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "conference-hall-equipment"
      ],
      "active": true,
      "sort": 430,
      "updated_at": null
    },
    {
      "id": "outdoor-seating",
      "category_id": "artworks",
      "name": {
        "ku": "شوێنی دانیشتنی دەرەوە",
        "ar": "جلسات خارجية",
        "en": "Outdoor Seating"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "outdoor-seating"
      ],
      "active": true,
      "sort": 440,
      "updated_at": null
    },
    {
      "id": "exhaust-ventilation",
      "category_id": "artworks",
      "name": {
        "ku": "ئامێرەکانی بەتاڵکردنەوە / هەواکێش",
        "ar": "أنظمة التهوية والشفط",
        "en": "Exhaust & Ventilation Systems"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "exhaust-ventilation"
      ],
      "active": true,
      "sort": 450,
      "updated_at": null
    },
    {
      "id": "kitchen-decor",
      "category_id": "artworks",
      "name": {
        "ku": "دیکۆری چێشتخانەکان",
        "ar": "ديكور المطابخ",
        "en": "Kitchen Decor"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "kitchen-decor"
      ],
      "active": true,
      "sort": 460,
      "updated_at": null
    },
    {
      "id": "contracting-and-decor",
      "category_id": "artworks",
      "name": {
        "ku": "بەڵێندەرایەتی و دیکۆر",
        "ar": "المقاولات والديكور",
        "en": "Contracting & Decor"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "contracting-and-decor"
      ],
      "active": true,
      "sort": 470,
      "updated_at": null
    },
    {
      "id": "auxiliary-medical-devices",
      "category_id": "artworks",
      "name": {
        "ku": "ئامێرە پزیشکییە یارمەتیدەرەکان",
        "ar": "الأجهزة الطبية المساعدة",
        "en": "Auxiliary Medical Devices"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "auxiliary-medical-devices"
      ],
      "active": true,
      "sort": 480,
      "updated_at": null
    },
    {
      "id": "ramadan-and-annual-events-seating",
      "category_id": "artworks",
      "name": {
        "ku": "دانیشتنەکانی تایبەت بە ڕەمەزان و بۆنە ساڵانەکان",
        "ar": "جلسات خاصة برمضان والفعاليات السنوية",
        "en": "Ramadan & Annual Events Seating"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "ramadan-and-annual-events-seating"
      ],
      "active": true,
      "sort": 490,
      "updated_at": null
    },
    {
      "id": "logistics-trolleys-and-scaffolding",
      "category_id": "artworks",
      "name": {
        "ku": "عەرەبانە لۆجستییەکان و ئەسکەلەکان",
        "ar": "عربات لوجستية وسقالات",
        "en": "Logistics Trolleys & Scaffolding"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "logistics-trolleys-and-scaffolding"
      ],
      "active": true,
      "sort": 500,
      "updated_at": null
    },
    {
      "id": "hotel-and-restaurant-supplies",
      "category_id": "artworks",
      "name": {
        "ku": "پێداویستییەکانی هۆتێل و چێشتخانە",
        "ar": "مستلزمات الفنادق والمطاعم",
        "en": "Hotel & Restaurant Supplies"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "hotel-and-restaurant-supplies"
      ],
      "active": true,
      "sort": 510,
      "updated_at": null
    },
    {
      "id": "doors",
      "category_id": "artworks",
      "name": {
        "ku": "دەرگاکان",
        "ar": "الأبواب",
        "en": "Doors"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "doors"
      ],
      "active": true,
      "sort": 520,
      "updated_at": null
    },
    {
      "id": "renovation-and-maintenance-works",
      "category_id": "artworks",
      "name": {
        "ku": "کارەکانی چاککردنەوە",
        "ar": "أعمال التجديد والصيانة",
        "en": "Renovation & Maintenance Works"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "renovation-and-maintenance-works"
      ],
      "active": true,
      "sort": 530,
      "updated_at": null
    },
    {
      "id": "canopies-and-ceilings",
      "category_id": "artworks",
      "name": {
        "ku": "سابات و سەقفەکان",
        "ar": "المظلات والأسقف",
        "en": "Canopies & Ceilings"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "canopies-and-ceilings"
      ],
      "active": true,
      "sort": 540,
      "updated_at": null
    },
    {
      "id": "gardens",
      "category_id": "artworks",
      "name": {
        "ku": "باخچەکان",
        "ar": "الحدائق",
        "en": "Gardens"
      },
      "short_description": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "specs": {
        "ku": null,
        "ar": null,
        "en": null
      },
      "default_size": null,
      "area_m2": null,
      "image_url": null,
      "gallery": [],
      "page_url": null,
      "tags": [
        "artworks",
        "gardens"
      ],
      "active": true,
      "sort": 550,
      "updated_at": null
    }
  ]
}
```
