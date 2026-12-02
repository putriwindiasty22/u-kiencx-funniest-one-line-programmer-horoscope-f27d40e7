import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Programmer Horoscope.
// Writes a single original horoscope line to /output/entry.txt.
// Gate: 1-159 characters, UTF-8, not only whitespace, single line.
const line =
  "Virgo: this week your standup update will be graded not on what you shipped, but on how confidently you describe work you haven't started.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
