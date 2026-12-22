import { mkdirSync, writeFileSync } from "node:fs";
const line = "I poached my only egg in truffle butter, crowned it with caviar and gold leaf on brioche, then ate it off a paper plate because every dish was dirty.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
