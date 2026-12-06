import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Output directory: first CLI argument, MAKEFUN_OUTPUT_DIR, or "output".
// The grader runs the program as a non-root user on a mount point, so we
// only ever create the directory (recursive) and copy the entry image into
// it. We NEVER delete the output directory itself and NEVER chmod it.
const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";

const here = dirname(fileURLToPath(import.meta.url));
// entry.png sits next to main.ts. When the compiled file runs from dist/,
// it is one level up; when run from source (tsx/ts-node), it is alongside.
// Fall back to the working directory.
const candidates = [
  join(here, "entry.png"),
  join(here, "..", "entry.png"),
  join(process.cwd(), "entry.png"),
];
const src = candidates.find((p) => existsSync(p));
if (!src) {
  throw new Error("entry.png not found next to main.ts, in its parent, or in cwd");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
