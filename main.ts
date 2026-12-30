// I Waved Back With My Indicator
//
// Joke structure: the bus speaks in first person, admits it saw the
// passenger and even "waved back" with its left indicator (a visual
// gag only a bus could pull), then hides behind the absurdly specific
// 8:14 timetable that allows the stop zero seconds — landing the
// punchline last: a depot reputation for punctuality to protect.

import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "I saw you waving — I even waved back with my left indicator — but the 8:14 timetable gives your stop zero seconds and I have a depot reputation for punctuality to protect.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
