import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My pillow whispered, 'Stay — your alarm has never held you like this,' and I chose love.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
