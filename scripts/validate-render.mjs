import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import YAML from "yaml";
import Ajv from "ajv/dist/2020.js";
const response = await fetch("https://render.com/schema/render.yaml.json");
if (!response.ok) throw Error(`Schema unavailable: ${response.status}`);
const schema = await response.json();
const ajv = new Ajv({ strict: false, allErrors: true, validateFormats: false });
const validate = ajv.compile(schema);
const valid = validate(YAML.parse(readFileSync("render.yaml", "utf8")));
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/render-validation.json",
  JSON.stringify(
    {
      schemaUrl: "https://render.com/schema/render.yaml.json",
      valid,
      errors: validate.errors,
    },
    null,
    2,
  ),
);
console.log({ valid, errors: validate.errors });
if (!valid) process.exitCode = 1;
