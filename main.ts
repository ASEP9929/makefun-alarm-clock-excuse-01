import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I rang at 7:00; you backhanded me off the nightstand and my batteries rolled under the dresser — consider this my nine-minute notice, effective every snooze since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
