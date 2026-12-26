import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const schemaFiles = [
  "rules/schemas/framework.schema.json",
  "rules/schemas/rule.schema.json",
  "rules/schemas/evidence.schema.json",
  "rules/schemas/classification.schema.json"
];

const ajv = new Ajv2020({
  allErrors: true,
  strict: true,
  allowUnionTypes: true,
  validateFormats: true
});

addFormats(ajv);

let failed = false;

console.log("\nPAN Next - JSON Schema Validation\n");

for (const relativePath of schemaFiles) {
  const fullPath = path.join(rootDir, relativePath);

  try {
    if (!fs.existsSync(fullPath)) {
      throw new Error("Schema file not found");
    }

    const raw = fs.readFileSync(fullPath, "utf8");
    const schema = JSON.parse(raw);

    if (schema.$schema !== "https://json-schema.org/draft/2020-12/schema") {
      throw new Error("Incorrect or missing JSON Schema draft declaration");
    }

    if (!schema.$id) {
      throw new Error("Missing schema $id");
    }

    ajv.compile(schema);

    console.log(`PASS  ${relativePath}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL  ${relativePath}`);
    console.error(`      ${error.message}`);
  }
}

console.log("\n--------------------------------");

if (failed) {
  console.error("SCHEMA VALIDATION FAILED");
  process.exitCode = 1;
} else {
  console.log("ALL FOUR SCHEMAS COMPILED SUCCESSFULLY");
}
