// Merges .github/cloudflare/wrangler.override.json into cloudflare/wrangler.jsonc and writes
// cloudflare/wrangler.deploy.json. Keeping the overrides outside the upstream file means a sync
// from upstream can never overwrite them. Run it from the cloudflare directory; it needs json5.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

// json5 is installed next to wrangler in the working directory, not beside this script.
const JSON5 = createRequire(join(process.cwd(), "noop.js"))("json5");

const base = JSON5.parse(readFileSync("wrangler.jsonc", "utf8"));
const override = JSON5.parse(readFileSync("../.github/cloudflare/wrangler.override.json", "utf8"));

// Top-level keys of the override replace the upstream values as a whole.
writeFileSync("wrangler.deploy.json", `${JSON.stringify({ ...base, ...override }, null, 2)}\n`);
console.log("Wrote wrangler.deploy.json with overrides:", Object.keys(override).join(", "));
