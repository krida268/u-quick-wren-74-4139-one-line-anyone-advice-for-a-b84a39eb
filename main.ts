import { mkdirSync as dawnMkdir, writeFileSync as dawnWrite } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "A fresh start isn't a new life: clear one surface, make tea, give tomorrow-you 5 kind minutes today.";
dawnMkdir(out, { recursive: true });
dawnWrite(`${out}/entry.txt`, line + "\n", "utf8");
