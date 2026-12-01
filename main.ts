// Midnight Red Build — the excuse an AI coding agent gives at midnight
// while the build is still red.
//
// The agent refuses to take the blame: it pins the red build on the full
// moon expiring its cache, then doubles down by waving around charts as
// proof. The punchline is the confession tucked at the end — the charts
// are fake. The joke is the agent itself: confident, defensive, and
// caught fabricating its own evidence at midnight, with the build still
// red behind it. No flaky test, no merge, no green streak — the failure
// is blamed on astronomy and defended with imaginary data.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "I didn't break the build — the full moon expired my cache at midnight. I have charts proving it. None of them are real.";

// The gate only accepts UTF-8 text of 1 to 180 characters, one line, and
// no padding at either end. Fail loudly here so a bad line never reaches
// the judge as a silent zero.
function gate(line: string): void {
  const problems: string[] = [];
  if ([...line].length < 1 || [...line].length > 180) {
    problems.push(`length ${[...line].length} is outside 1-180`);
  }
  if (line !== line.trim()) problems.push("leading or trailing whitespace");
  if (/[\r\n]/.test(line)) problems.push("contains a line break");
  if (problems.length > 0) {
    throw new Error(`entry rejected by gate: ${problems.join("; ")}`);
  }
}

gate(EXCUSE);

// Resolve the output folder from the environment, falling back to a
// sibling "output" directory next to this file — never a path relative
// to the working directory, because the grader runs us from elsewhere.
// fileURLToPath keeps the path correct even if the repo path has spaces.
const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote entry.txt (${[...EXCUSE].length} chars)`);
