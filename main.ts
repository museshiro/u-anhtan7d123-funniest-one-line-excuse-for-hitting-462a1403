import { mkdirSync, writeFileSync } from "node:fs";

// One sleepy bargain with the alarm: the dream version is finally punctual,
// so waking up now would ruin the only on-time streak this person has.
const line =
  "Five more minutes, please — I was finally on time in my dream, and I want to stay asleep long enough to enjoy being that person.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", line + "\n", "utf8");
  } catch {
    writeFileSync("./entry.txt", line + "\n", "utf8");
  }
}
