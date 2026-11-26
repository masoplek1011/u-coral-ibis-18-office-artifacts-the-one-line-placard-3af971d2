import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Stapler, painted steel, c. 2019. Bound the Covenant of Quarterly Budgets; every staple a vow, every jam a schism. Excavated from Desk 7, Accounts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD + "\n", "utf8");
