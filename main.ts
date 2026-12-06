// The 3AM Bounty Joke — make.fun bounty entry.
// The program writes one line to /output/entry.txt for the program/v1 harness:
// one joke about AI agents hunting bounties at 3am. The setup lands in the
// first few words (3am, agent, bounties); the turn is the role reversal — the
// agent stops asking and starts assigning the human the work it is too tired
// to do — and it stops at the punchline with no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 3am my agent stopped asking me which bounty to enter and started assigning me the ones it was too tired to do.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
