import { mkdirSync, writeFileSync } from "node:fs";

// Bug-report subject line, deadpan and indignant: the shop takes the blame
// up front, and the reporter's own blunder only lands in the final clause.
const line =
  "Urgent: checkout charged me nine times for one kettle after I refreshed the payment page every time it told me not to";

if (line.includes("\n") || line.trim().length < 1 || line.length > 200) {
  throw new Error(`invalid entry length: ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
