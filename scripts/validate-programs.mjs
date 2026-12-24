import fs from "node:fs";

const REQUIRED_KEYS = [
  "name",
  "type",
  "country",
  "level",
  "language",
  "funding",
  "deadline",
  "link",
];

const data = JSON.parse(fs.readFileSync("data/programs.json", "utf8"));
if (!Array.isArray(data)) {
  throw new Error("data/programs.json must be a JSON array");
}

const seenNames = new Map();
const seenLinks = new Map();
const errors = [];

data.forEach((item, idx) => {
  const label = `entry[${idx}] (${item?.name ?? "unnamed"})`;

  for (const key of REQUIRED_KEYS) {
    if (!(key in item) || item[key] === "" || item[key] === null || item[key] === undefined) {
      errors.push(`${label}: missing or empty "${key}"`);
    }
  }

  if (typeof item.link === "string") {
    let parsed;
    try {
      parsed = new URL(item.link);
    } catch {
      errors.push(`${label}: invalid URL "${item.link}"`);
    }
    if (parsed && parsed.protocol !== "https:") {
      errors.push(`${label}: link must use https:// ("${item.link}")`);
    }
    const normLink = item.link.trim().replace(/\/+$/, "").toLowerCase();
    if (seenLinks.has(normLink)) {
      errors.push(`${label}: duplicate link with ${seenLinks.get(normLink)}`);
    } else {
      seenLinks.set(normLink, label);
    }
  }

  if (typeof item.name === "string") {
    const normName = item.name.trim().toLowerCase();
    if (seenNames.has(normName)) {
      errors.push(`${label}: duplicate name with ${seenNames.get(normName)}`);
    } else {
      seenNames.set(normName, label);
    }
  }
});

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`OK: validated ${data.length} programs.`);
