// Usage: node scripts/validate.mjs <schema> <file-or-dir>...
// Directories are scanned for *.json (no shell globbing needed, so it works on Windows too).
import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import fs from "node:fs";
import path from "node:path";

const [schemaPath, ...inputs] = process.argv.slice(2);
const ajv = new Ajv({ allErrors: true, strict: true, strictRequired: false });
addFormats(ajv);
const validate = ajv.compile(JSON.parse(fs.readFileSync(schemaPath, "utf8")));

const files = inputs.flatMap((p) =>
  fs.statSync(p).isDirectory()
    ? fs.readdirSync(p).filter((f) => f.endsWith(".json")).map((f) => path.join(p, f))
    : [p],
);

let ok = true;
for (const f of files) {
  const valid = validate(JSON.parse(fs.readFileSync(f, "utf8")));
  console.log(`${valid ? "valid  " : "INVALID"} ${f}`);
  if (!valid) console.log(ajv.errorsText(validate.errors, { separator: "\n  " }).replace(/^/, "  "));
  ok &&= valid;
}
process.exit(ok ? 0 : 1);
