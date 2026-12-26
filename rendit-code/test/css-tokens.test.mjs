import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { readTokens } from "../core/config.mjs";

test("reads design tokens directly from native CSS without compiling Sass", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "rendit-css-tokens-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const file = path.join(root, "theme.css");
  fs.writeFileSync(
    file,
    `@layer theme {
  :root {
    --blue-500: oklch(0.6 0.2 240);
    --primary: var(--blue-500);
    --shadow-soft: 0 2px 8px #0002;
    --radius-card: 1rem;
    --gradient-brand: linear-gradient(90deg, red, blue);
    --ease-spring: cubic-bezier(.2, 1.5, .4, 1);
  }
}`,
  );

  const tokens = await readTokens(file);
  assert.deepEqual(tokens.colors, ["blue-500", "primary"]);
  assert.deepEqual(tokens.shadows, ["soft"]);
  assert.deepEqual(tokens.radius, ["card"]);
  assert.deepEqual(tokens.gradients, ["brand"]);
  assert.deepEqual(tokens.eases, ["spring"]);
  assert.equal(tokens.warning, null);
});
