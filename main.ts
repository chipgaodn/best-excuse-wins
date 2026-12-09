import { mkdirSync, writeFileSync } from "node:fs";

// One killer line: the funniest excuse for missing a deadline.
const ENTRY =
  "My laptop died mid-save, the backup lived on the same laptop, and IT has already sent flowers — addressed to my deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf-8");
