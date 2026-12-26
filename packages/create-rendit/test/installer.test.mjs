import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createEngine } from "../../../rendit-code/index.mjs";
import {
  detectPackageManager,
  resolveEnginePackageDir,
  scaffoldProject,
} from "../lib/setup.mjs";

const enginePackageDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "..",
  "rendit-code",
);

function createProject(
  t,
  {
    scripts = {},
    files = {},
    layout = "export default function RootLayout({ children }) { return children; }\n",
  } = {},
) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "rendit-installer-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "src", "app"), { recursive: true });
  fs.writeFileSync(
    path.join(root, "package.json"),
    JSON.stringify({
      name: "test-next-app",
      dependencies: { next: "16.0.0" },
      scripts,
    }),
  );
  fs.writeFileSync(path.join(root, "src", "app", "layout.tsx"), layout);
  for (const [file, contents] of Object.entries(files)) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, contents);
  }
  return root;
}

test("installs CSS template without Sass and preserves original Next scripts", (t) => {
  const root = createProject(t, {
    scripts: { dev: "next dev", build: "next build", start: "next start" },
  });
  const result = scaffoldProject({
    root,
    enginePackageDir,
    mode: "engine",
    style: "css",
    skipInstall: true,
    log: () => {},
  });
  const pkg = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  );
  const config = fs.readFileSync(path.join(root, "rendit.config.mjs"), "utf8");
  const layout = fs.readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");

  assert.equal(result.packageManager, "npm");
  assert.equal(
    pkg.devDependencies["rendit-engine"],
    `^${JSON.parse(fs.readFileSync(path.join(enginePackageDir, "package.json"))).version}`,
  );
  assert.match(config, /import\("rendit-engine"\)\.RenDitConfig/);
  assert.equal(pkg.devDependencies.sass, undefined);
  assert.equal(pkg.scripts.dev, "rendit dev");
  assert.equal(pkg.scripts.build, "rendit build && next build");
  assert.equal(pkg.scripts["next:dev"], "next dev");
  assert.equal(pkg.scripts["next:build"], "next build");
  assert.match(config, /tokens: "src\/assets\/css\/rendit\.css"/);
  assert.match(config, /screensOutput: null/);
  assert.ok(fs.existsSync(path.join(root, "src/assets/css/rendit.css")));
  assert.match(layout, /assets\/css\/rendit\.css/);
  assert.match(layout, /assets\/css\/generated\/rendit-code\.css/);
});

test("builds generated utilities from the installed native CSS token file", async (t) => {
  const root = createProject(t);
  fs.writeFileSync(
    path.join(root, "src/app/page.tsx"),
    '<main className="p-20 bg-primary text-white">RenDit</main>',
  );
  scaffoldProject({
    root,
    enginePackageDir,
    mode: "engine",
    style: "css",
    skipInstall: true,
    log: () => {},
  });

  const engine = await createEngine(root, { log: () => {} });
  const result = await engine.build();
  const output = fs.readFileSync(
    path.join(root, "src/assets/css/generated/rendit-code.css"),
    "utf8",
  );
  assert.ok(result.count > 0);
  assert.match(output, /\.p-20/);
  assert.match(output, /\.bg-primary/);
  assert.ok(engine.config.tokenInfo.colors.includes("primary"));
});

test("installs the SCSS template and adds Sass as a development dependency", (t) => {
  const root = createProject(t, {
    layout:
      '"use client";\nexport default function RootLayout({ children }) { return children; }\n',
  });
  scaffoldProject({
    root,
    enginePackageDir,
    mode: "engine",
    style: "scss",
    skipInstall: true,
    log: () => {},
  });
  const pkg = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  );
  const config = fs.readFileSync(path.join(root, "rendit.config.mjs"), "utf8");

  assert.equal(pkg.devDependencies.sass, "^1.108.0");
  assert.ok(fs.existsSync(path.join(root, "src/assets/scss/RenDit_UI.scss")));
  assert.match(config, /tokens: "src\/assets\/scss\/settings\/_index\.scss"/);
  assert.match(
    config,
    /versionOutput: "src\/assets\/scss\/generated\/_version\.scss"/,
  );
  const layout = fs.readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");
  assert.ok(
    layout.indexOf('"use client";') <
      layout.indexOf('import "../assets/scss/RenDit_UI.scss";'),
  );
});

test("does not overwrite an existing RenDit configuration", (t) => {
  const root = createProject(t, {
    files: { "rendit.config.mjs": "export default { safelist: ['p-4'] };\n" },
  });
  assert.throws(
    () =>
      scaffoldProject({
        root,
        enginePackageDir,
        mode: "engine",
        style: "css",
        skipInstall: true,
        log: () => {},
      }),
    /уже есть rendit\.config\.mjs/,
  );
  assert.equal(
    fs.readFileSync(path.join(root, "rendit.config.mjs"), "utf8"),
    "export default { safelist: ['p-4'] };\n",
  );
});

test("detects package manager from project declaration or lockfile", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "rendit-manager-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  assert.equal(detectPackageManager(root), "npm");
  assert.equal(
    detectPackageManager(root, { packageManager: "pnpm@9.0.0" }),
    "pnpm",
  );
  fs.writeFileSync(path.join(root, "yarn.lock"), "");
  assert.equal(detectPackageManager(root), "yarn");
  assert.equal(
    detectPackageManager(root, { packageManager: "pnpm@9.0.0" }),
    "pnpm",
  );
  fs.writeFileSync(path.join(root, "bun.lock"), "");
  assert.equal(detectPackageManager(root), "yarn");
  fs.rmSync(path.join(root, "yarn.lock"));
  assert.equal(detectPackageManager(root), "bun");
});

test("resolves the published rendit-engine package", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "rendit-package-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "package.json"), "{}");

  const enginePackageDir = path.join(root, "node_modules", "rendit-engine");
  fs.mkdirSync(enginePackageDir, { recursive: true });
  fs.writeFileSync(
    path.join(enginePackageDir, "package.json"),
    JSON.stringify({ name: "rendit-engine", version: "0.1.0" }),
  );

  assert.equal(resolveEnginePackageDir(root), enginePackageDir);
});
