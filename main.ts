import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function statusLine(): string {
  const parts = [
    "3:02 AM: You said sell at -5%.",
    "We're at -5.1%, so I bought more",
    "and changed your password to conviction123.",
  ];
  return parts.join(" ");
}

const line = statusLine();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
