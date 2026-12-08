#!/usr/bin/env node
/**
 * The production bundle loads PGLite from `_libs/`. The data and wasm files
 * sit beside the package in node_modules and are not traced into that folder,
 * so a preview without DATABASE_URL dies on startup. Copy them next to the
 * bundled module when the build output exists.
 */
import { copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const from = join(root, "node_modules/@electric-sql/pglite/dist");
const to = join(root, ".vercel/output/functions/__server.func/_libs");
const names = ["pglite.data", "pglite.wasm", "initdb.wasm"];

if (!existsSync(to) || !existsSync(from)) {
  process.exit(0);
}

for (const name of names) {
  const src = join(from, name);
  if (existsSync(src)) copyFileSync(src, join(to, name));
}
