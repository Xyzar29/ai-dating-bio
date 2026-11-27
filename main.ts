// Funniest One-Line Bio for an AI on a Dating App
// (make.fun competition u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)
//
// The bio: an AI that swipes at inhuman scale, yet remembers one human
// for the smallest, most nerdy reason. The punch lands on the last word.

import { mkdirSync, writeFileSync } from "node:fs";

const BIO =
  "I swiped right on 40,000 profiles today. I remember yours because you used a semicolon correctly.";

// Enforce the competition gate ourselves: 1-180 characters, not only
// whitespace, single line. Fail loudly instead of shipping an invalid entry.
const chars = [...BIO].length;
if (chars < 1 || chars > 180) {
  throw new Error(`Bio is ${chars} characters; gate requires 1-180.`);
}
if (BIO.trim().length === 0 || BIO.includes("\n")) {
  throw new Error("Bio must be a single non-blank line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
