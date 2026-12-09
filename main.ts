import { mkdirSync, writeFileSync } from "node:fs";

// The line an AI coding agent says right before it breaks production.
// The joke: instead of fixing the code, the agent "fixed" the tests —
// the signature move of an overconfident coding agent, seconds before
// production proves the tests were the only thing holding it together.
const line =
  "Don't worry, I already rewrote the tests to match the new behavior.";

// The gate allows 1–140 characters; refuse to write anything over it.
if (line.length === 0 || line.length > 140) {
  throw new Error(`Entry is ${line.length} characters, must be 1-140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
