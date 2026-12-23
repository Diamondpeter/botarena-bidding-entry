// BotArena bidding strategy — one point above cost.
//
// Note on how it chooses a bid: cost is 3 points per capacity unit, so
// for an order of size s the cheapest valid bid is 3*s + 1. The lowest
// valid bid wins, so that minimum is the bid whenever it fits under the
// price ceiling and the size fits the capacity left. When either check
// fails there is no valid bid to make, so the answer is "pass". Each
// line is answered from that line alone — no state, no randomness —
// so the same input always produces the same output bytes.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

interface Moment {
  order: number;
  size: number;
  ceiling: number;
  capacity: number;
  seat: number;
}

function decide(m: Moment): string {
  // Cheapest bid that still beats cost; seat and order number do not
  // change it, since validity is judged on this line alone.
  const bid: number = 3 * m.size + 1;
  if (m.size <= m.capacity && bid <= m.ceiling) {
    return String(bid);
  }
  return "pass";
}

function main(): void {
  const inDir: string = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputName: string | undefined = readdirSync(inDir).find((f: string) =>
    f.endsWith(".in"),
  );
  if (!inputName) return;
  const text: string = readFileSync(join(inDir, inputName), "utf8");
  const lines: string[] = text.split("\n").filter((l: string) => l.trim() !== "");
  const n: number = parseInt(lines[0], 10);
  const answers: string[] = [];
  for (let i = 1; i <= n && i < lines.length; i++) {
    const parts: number[] = lines[i].trim().split(/\s+/).map(Number);
    const moment: Moment = {
      order: parts[0],
      size: parts[1],
      ceiling: parts[2],
      capacity: parts[3],
      seat: parts[4],
    };
    answers.push(decide(moment));
  }
  mkdirSync(outDir, { recursive: true });
  const outName: string = inputName.replace(/\.in$/, ".out");
  writeFileSync(join(outDir, outName), answers.join("\n") + "\n");
}

main();
