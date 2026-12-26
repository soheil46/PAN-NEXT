import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const suites = [
  {
    name: "framework",
    schema: "rules/schemas/framework.schema.json",
    fixtures: "tests/fixtures/framework.fixtures.json"
  },
  {
    name: "rule",
    schema: "rules/schemas/rule.schema.json",
    fixtures: "tests/fixtures/rule.fixtures.json"
  },
  {
    name: "evidence",
    schema: "rules/schemas/evidence.schema.json",
    fixtures: "tests/fixtures/evidence.fixtures.json"
  },
  {
    name: "classification",
    schema: "rules/schemas/classification.schema.json",
    fixtures: "tests/fixtures/classification.fixtures.json"
  }
];

const ajv = new Ajv2020({
  allErrors: true,
  strict: true,
  allowUnionTypes: true,
  validateFormats: true
});

addFormats(ajv);

let totalPassed = 0;
let totalFailed = 0;

console.log("\nPAN Next - Fixture Validation\n");

for (const suite of suites) {
  console.log(`\nSuite: ${suite.name}`);

  try {
    const schemaPath = path.join(rootDir, suite.schema);
    const fixturePath = path.join(rootDir, suite.fixtures);

    const schema = JSON.parse(
      fs.readFileSync(schemaPath, "utf8")
    );

    const fixtures = JSON.parse(
      fs.readFileSync(fixturePath, "utf8")
    );

    const validate = ajv.compile(schema);

    for (const testCase of fixtures.valid ?? []) {
      const isValid = validate(testCase.data);

      if (isValid) {
        totalPassed++;
        console.log(`PASS  ${testCase.case}`);
      } else {
        totalFailed++;
        console.error(`FAIL  ${testCase.case}`);
        console.error(ajv.errorsText(validate.errors));
      }
    }

    for (const testCase of fixtures.invalid ?? []) {
      const isValid = validate(testCase.data);

      if (!isValid) {
        totalPassed++;
        console.log(`PASS  ${testCase.case} (correctly rejected)`);
      } else {
        totalFailed++;
        console.error(`FAIL  ${testCase.case} (incorrectly accepted)`);
      }
    }

    if (
      !Array.isArray(fixtures.valid) ||
      !Array.isArray(fixtures.invalid) ||
      fixtures.valid.length === 0 ||
      fixtures.invalid.length === 0
    ) {
      throw new Error("Missing valid or invalid fixture cases");
    }

  } catch (error) {
    totalFailed++;
    console.error(`SUITE ERROR: ${error.message}`);
  }
}

console.log("\n--------------------------------");
console.log(`Passed: ${totalPassed}`);
console.log(`Failed: ${totalFailed}`);

if (totalFailed > 0) {
  console.error("\nFIXTURE VALIDATION FAILED");
  process.exitCode = 1;
} else {
  console.log("\nALL FIXTURE TESTS PASSED");
}
