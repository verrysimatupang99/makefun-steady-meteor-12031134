import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const slogan = "make.fun: burn tokens, top the board, bank USDC";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), slogan, "utf8");
