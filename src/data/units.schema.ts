/** JSON Schema (draft 2020-12) for the public /data/units.json catalog. */
export function buildUnitsSchema(siteUrl: string) {
  const source = (siteUrl || "https://antika-factory.netlify.app").replace(/\/+$/, "");
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    $id: `${source}/data/units.schema.json`,
    title: "Antika Factory Units Catalog",
    description:
      "Machine-readable catalog of units, products and services published by the Antika Factory website.",
    type: "object",
    additionalProperties: false,
    required: ["schema_version", "generated_at", "source", "categories", "units"],
    properties: {
      schema_version: { const: 1 },
      generated_at: { type: "string", format: "date-time" },
      source: { type: "string", format: "uri", pattern: "^https?://" },
      categories: {
        type: "array",
        items: { $ref: "#/$defs/category" },
      },
      units: {
        type: "array",
        items: { $ref: "#/$defs/unit" },
      },
    },
    $defs: {
      localized_text: {
        type: "object",
        additionalProperties: false,
        required: ["ku", "ar", "en"],
        properties: {
          ku: { type: ["string", "null"] },
          ar: { type: ["string", "null"] },
          en: { type: ["string", "null"] },
        },
      },
      category: {
        type: "object",
        additionalProperties: false,
        required: ["id", "name", "sort"],
        properties: {
          id: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
          name: { $ref: "#/$defs/localized_text" },
          sort: { type: "integer" },
        },
      },
      unit: {
        type: "object",
        additionalProperties: false,
        required: [
          "id",
          "category_id",
          "name",
          "short_description",
          "specs",
          "default_size",
          "area_m2",
          "image_url",
          "gallery",
          "page_url",
          "tags",
          "active",
          "sort",
          "updated_at",
        ],
        properties: {
          id: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
          category_id: {
            anyOf: [
              { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
              { type: "null" },
            ],
          },
          name: { $ref: "#/$defs/localized_text" },
          short_description: { $ref: "#/$defs/localized_text" },
          specs: { $ref: "#/$defs/localized_text" },
          default_size: { type: ["string", "null"] },
          area_m2: { type: ["number", "null"], minimum: 0 },
          image_url: { type: ["string", "null"], format: "uri" },
          gallery: {
            type: "array",
            items: { type: "string", format: "uri" },
          },
          page_url: { type: ["string", "null"], format: "uri" },
          tags: {
            type: "array",
            items: { type: "string" },
          },
          active: { type: "boolean" },
          sort: { type: "integer" },
          updated_at: { type: ["string", "null"], format: "date-time" },
          price_note: { $ref: "#/$defs/localized_text" },
        },
      },
    },
  } as const;
}
