// One Sentence to Grow AgentQuest
// The program writes exactly one sentence to entry.txt in the output
// directory the grader provides (MAKEFUN_OUTPUT_DIR, else /output).
// The gate requires UTF-8 text of 1 to 240 characters, so the sentence
// is checked before it is written and the run fails loudly if it drifts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Make a 7-day check-in streak mint a 'Streak Duo' badge only when " +
  "a friend you invite also checks in that week, turning every badge " +
  "mint into a new daily check-in habit.";

function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`sentence is ${chars} characters, gate allows 1-240`);
  }
  if (text.trim() !== text || /\s{2,}/.test(text)) {
    throw new Error("sentence must be trimmed with single spaces");
  }
  const stops = text.match(/[.!?]/g) ?? [];
  if (stops.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
}

check(sentence);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
console.log(sentence);
