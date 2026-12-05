import { mkdirSync, writeFileSync } from "node:fs";

// The rice cooker's line, built from its three beats:
// the long observation, the verdict on six years of soup, and the
// ambush saved for the last few words.
const OBSERVATION = "I have watched you add 'just a little more water' for six years.";
const VERDICT = "Six years of soup.";
const AMBUSH = "Tonight, I hid the measuring cup. You're welcome.";

const LINE = [OBSERVATION, VERDICT, AMBUSH].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
