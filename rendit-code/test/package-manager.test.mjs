import assert from "node:assert/strict";
import test from "node:test";
import { getEngineUpdateArgs } from "../core/package-manager.mjs";

test("updates rendit-engine with the selected package manager", () => {
  assert.deepEqual(getEngineUpdateArgs("npm"), [
    "install",
    "--save-dev",
    "rendit-engine@latest",
  ]);
  assert.deepEqual(getEngineUpdateArgs("pnpm"), [
    "add",
    "--save-dev",
    "rendit-engine@latest",
  ]);
  assert.deepEqual(getEngineUpdateArgs("yarn"), [
    "add",
    "--dev",
    "rendit-engine@latest",
  ]);
  assert.deepEqual(getEngineUpdateArgs("bun"), [
    "add",
    "--dev",
    "rendit-engine@latest",
  ]);
});

test("rejects unknown package managers instead of silently choosing npm", () => {
  assert.throws(() => getEngineUpdateArgs("unknown"), /Неподдерживаемый/);
});
