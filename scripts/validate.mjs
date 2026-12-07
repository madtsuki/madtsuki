import Ajv from "ajv/dist/2020.js"; import addFormats from "ajv-formats"; import fs from "fs";
const [schemaPath, ...files] = process.argv.slice(2);
const ajv = new Ajv({ allErrors: true, strict: true, strictRequired: false }); addFormats(ajv);
const validate = ajv.compile(JSON.parse(fs.readFileSync(schemaPath, "utf8")));
let ok = true;
for (const f of files) { const v = validate(JSON.parse(fs.readFileSync(f, "utf8"))); console.log(f, v ? "valid" : JSON.stringify(validate.errors, null, 1)); ok &&= v; }
process.exit(ok ? 0 : 1);
