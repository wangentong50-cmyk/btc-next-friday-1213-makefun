import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Spot sat near $47.7k on 2026-12-13 after a brutal quarter: down about
// 29% in a month, with Q4 long liquidations topping $10B and futures
// positioning crowded short. That mix argues squeeze, not fresh breakdown:
// one exact number for Friday 2026-12-18, one positioning reason.
const price = "$49,420";
const reason =
  "crowded shorts after Q4's $10B long flush get squeezed as spot holds $47k into thin year-end liquidity";
const entry = `BTC ${price} next Friday: ${reason}.`;

// Structural check: exactly one headline price (the $47k support mention
// is context, not a second call), dated to next Friday, one reason after
// the colon, no range or percentage hedging.
if (!/^BTC \$\d{2},\d{3} next Friday: /.test(entry))
  throw new Error("gate: must open with one exact BTC price for next Friday");
if (/\d\s*[-–]\s*\$?\d/.test(entry) || entry.includes("%"))
  throw new Error("gate: no ranges or percentages");
if (!entry.includes("crowded shorts")) throw new Error("gate: positioning reason missing");
// Gate: one line, 1-160 characters.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n"))
  throw new Error(`gate: ${entry.length} chars outside 1-160 or multiline`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
