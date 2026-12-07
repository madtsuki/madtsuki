// Validates madtsuki.json files and their translations.
//
// Usage: node scripts/validate.mjs <path>...
//   A directory is treated as a project root: its madtsuki.json and every
//   .madtsuki/madtsuki.<locale>.json. Directories without a madtsuki.json are
//   searched one level down (so `examples` checks every example project).
//   A file is checked against the schema its name implies.
import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const schemaDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../schema/v1");
const ajv = new Ajv({ allErrors: true, strict: true, strictRequired: false });
addFormats(ajv);
const load = (name) => ajv.compile(JSON.parse(fs.readFileSync(path.join(schemaDir, name), "utf8")));
const validateProject = load("madtsuki.schema.json");
const validateTranslation = load("madtsuki.translation.schema.json");

const translationName = /^madtsuki\.([a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*)\.json$/;

function projectFiles(dir) {
  const files = [path.join(dir, "madtsuki.json")];
  const tdir = path.join(dir, ".madtsuki");
  if (fs.existsSync(tdir)) {
    for (const f of fs.readdirSync(tdir).sort()) files.push(path.join(tdir, f));
  }
  return files;
}

function expand(p) {
  if (!fs.statSync(p).isDirectory()) return [p];
  if (fs.existsSync(path.join(p, "madtsuki.json"))) return projectFiles(p);
  return fs
    .readdirSync(p, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(p, e.name, "madtsuki.json")))
    .flatMap((e) => projectFiles(path.join(p, e.name)));
}

let ok = true;
for (const file of process.argv.slice(2).flatMap(expand)) {
  const name = path.basename(file);
  const inTranslations = path.basename(path.dirname(file)) === ".madtsuki";
  let validate;
  let problem;
  if (!inTranslations) validate = validateProject;
  else if (translationName.test(name)) validate = validateTranslation;
  else problem = "not a translation file: name it madtsuki.<locale>.json (BCP 47 locale)";

  if (validate && !validate(JSON.parse(fs.readFileSync(file, "utf8")))) {
    problem = ajv.errorsText(validate.errors, { separator: "\n  " });
  }
  console.log(`${problem ? "INVALID" : "valid  "} ${file}`);
  if (problem) console.log(`  ${problem}`);
  ok &&= !problem;
}
process.exit(ok ? 0 : 1);
