/**
 * Fetches Google Place Photo references for each recommendation using the
 * Places API Text Search, then writes src/app/data/placePhotoRefs.json.
 *
 * Usage:
 *   export GOOGLE_MAPS_API_KEY="your_key"   # or VITE_GOOGLE_MAPS_API_KEY
 *   npm run fetch-place-photos
 *
 * Enable "Places API" in Google Cloud. Billing is required for most projects.
 * @see https://developers.google.com/maps/documentation/places/web-service/search-text
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const key = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY;
if (!key) {
  console.error("Set GOOGLE_MAPS_API_KEY (or VITE_GOOGLE_MAPS_API_KEY) and run again.");
  process.exit(1);
}

const indexPath = join(root, "src/app/data/recommendationPhotoIndex.json");
const outPath = join(root, "src/app/data/placePhotoRefs.json");
const index = JSON.parse(readFileSync(indexPath, "utf8"));

const out = {};
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

for (let i = 0; i < index.length; i++) {
  const { id, query } = index[i];
  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${key}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
    console.warn(id, "→", data.status, data.error_message || "");
    await delay(200);
    continue;
  }
  const first = data.results?.[0];
  const ref = first?.photos?.[0]?.photo_reference;
  if (ref) {
    out[id] = ref;
  } else {
    console.warn("No photo for", id, "—", query);
  }
  if (i < index.length - 1) await delay(200);
}

writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
console.log("Wrote", Object.keys(out).length, "of", index.length, "place photo references to placePhotoRefs.json");
