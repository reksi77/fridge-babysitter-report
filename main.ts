import { mkdirSync, writeFileSync } from "node:fs";

// The fridge, filing its 3 a.m. babysitter report on Clint Yeastwood,
// the sourdough starter it was left in charge of overnight.
const line =
  "3:07 a.m. babysitter report: Clint Yeastwood, your sourdough starter, doubled past his rubber band, popped his lid, and wants flour. Come feed your son.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
