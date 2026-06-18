import fs from "node:fs";
import { chooseReply } from "./edie.js";

const [, , patternsPath, ...messageParts] = process.argv;

if (!patternsPath || messageParts.length === 0) {
  console.error("Usage: node src/cli.js examples/patterns.json \"message\"");
  process.exit(2);
}

const data = JSON.parse(fs.readFileSync(patternsPath, "utf8"));
const patterns = Array.isArray(data) ? data : data.speechPatterns || [];
console.log(chooseReply(patterns, messageParts.join(" ")));
