import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const dataPath = path.join(root, "dist", "data", "units.json");
const schemaPath = path.join(root, "dist", "data", "units.schema.json");

const errors = [];
const fail = (message) => errors.push(message);

if (!fs.existsSync(dataPath) || !fs.existsSync(schemaPath)) {
  console.error("✖ Units catalog not found in dist/data/.");
  console.error("  Run `npm run build` first so the Vite build can generate it.");
  process.exit(1);
}

let data;
let schema;
try {
  data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
} catch (error) {
  console.error(`✖ Could not parse generated units JSON: ${error.message}`);
  process.exit(1);
}

const ajv = new Ajv2020({ allErrors: true, strict: false, validateFormats: false });
const validate = ajv.compile(schema);

if (!validate(data)) {
  for (const issue of validate.errors ?? []) {
    fail(`schema ${issue.instancePath || "/"} ${issue.message}`);
  }
}

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isAbsoluteHttpsUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname);
  } catch {
    return false;
  }
};
const hasName = (value) =>
  Boolean(
    value &&
      ["ku", "ar", "en"].some(
        (language) => typeof value[language] === "string" && value[language].trim().length > 0
      )
  );

if (data?.schema_version !== 1) fail("schema_version must be 1");
if (!data?.source || !/^https?:\/\//.test(data.source)) fail("source must be an absolute http(s) URL");
if (!data?.generated_at || Number.isNaN(Date.parse(data.generated_at))) {
  fail("generated_at must be a valid ISO-8601 timestamp");
}

const categories = Array.isArray(data?.categories) ? data.categories : [];
const units = Array.isArray(data?.units) ? data.units : [];
const categoryIds = new Set();

categories.forEach((category, index) => {
  const where = `categories[${index}]`;
  if (!slugPattern.test(category?.id ?? "")) fail(`${where}.id is not a stable slug: ${category?.id}`);
  if (categoryIds.has(category?.id)) fail(`${where}.id is duplicated: ${category?.id}`);
  categoryIds.add(category?.id);
  if (!hasName(category?.name)) fail(`${where}.name is empty in all languages`);
  if (!Number.isInteger(category?.sort)) fail(`${where}.sort must be an integer`);
  if (index > 0 && category?.sort < categories[index - 1]?.sort) {
    fail(`${where}.sort is not ascending`);
  }
});

const unitIds = new Set();
units.forEach((unit, index) => {
  const where = `units[${index}] (${unit?.id ?? "no-id"})`;
  if (!slugPattern.test(unit?.id ?? "")) fail(`${where}: id is not a stable slug`);
  if (unitIds.has(unit?.id)) fail(`${where}: id is duplicated`);
  unitIds.add(unit?.id);
  if (!hasName(unit?.name)) fail(`${where}: name is empty in all languages`);
  if (unit?.category_id !== null && !categoryIds.has(unit?.category_id)) {
    fail(`${where}: category_id does not reference a category`);
  }
  if (unit?.image_url !== null && !isAbsoluteHttpsUrl(unit?.image_url)) {
    fail(`${where}: image_url must be an absolute https URL or null`);
  }
  if (unit?.page_url !== null && !isAbsoluteHttpsUrl(unit?.page_url)) {
    fail(`${where}: page_url must be an absolute https URL or null`);
  }
  if (!Array.isArray(unit?.gallery) || unit.gallery.some((url) => !isAbsoluteHttpsUrl(url))) {
    fail(`${where}: gallery must contain only absolute https URLs`);
  }
  if (!Array.isArray(unit?.tags)) fail(`${where}: tags must be an array`);
  if (typeof unit?.active !== "boolean") fail(`${where}: active must be a boolean`);
  if (!Number.isInteger(unit?.sort)) fail(`${where}: sort must be an integer`);
  if (index > 0 && unit?.sort < units[index - 1]?.sort) {
    fail(`${where}: sort is not ascending`);
  }
  if (unit?.area_m2 !== null && (typeof unit?.area_m2 !== "number" || unit.area_m2 < 0)) {
    fail(`${where}: area_m2 must be a non-negative number or null`);
  }
  if (unit?.updated_at !== null && Number.isNaN(Date.parse(unit?.updated_at))) {
    fail(`${where}: updated_at must be an ISO date or null`);
  }
});

if (errors.length > 0) {
  console.error(`✖ units.json validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `✔ units.json is valid (${categories.length} categories, ${units.length} units, ${data.generated_at})`
);
