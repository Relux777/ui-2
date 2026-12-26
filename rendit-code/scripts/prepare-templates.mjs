import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const engineDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const repoDir = path.resolve(engineDir, "..");
const scssDir = path.join(repoDir, "src", "assets", "scss");
const templatesDir = path.join(engineDir, "templates");
const scssTemplateDir = path.join(templatesDir, "scss");
const cssTemplateDir = path.join(templatesDir, "css");
const { version } = JSON.parse(
  fs.readFileSync(path.join(engineDir, "package.json"), "utf8"),
);
const extensionPackage = JSON.parse(
  fs.readFileSync(path.join(engineDir, "vscode", "package.json"), "utf8"),
);

if (!fs.existsSync(path.join(scssDir, "RenDit_UI.scss"))) {
  throw new Error(`RenDit SCSS entrypoint was not found: ${scssDir}`);
}

fs.rmSync(scssTemplateDir, { recursive: true, force: true });
fs.mkdirSync(scssTemplateDir, { recursive: true });
fs.cpSync(scssDir, scssTemplateDir, {
  recursive: true,
  filter: (source) =>
    path.relative(scssDir, source).split(path.sep)[0] !== "generated",
});

fs.mkdirSync(cssTemplateDir, { recursive: true });
const sass = await import("sass").catch(() => {
  throw new Error(
    "Sass is required to prepare the distributable CSS template. Install project dependencies first.",
  );
});
const compiled = sass.compile(path.join(scssDir, "RenDit_UI.scss"), {
  style: "expanded",
  loadPaths: [scssDir],
});
fs.writeFileSync(
  path.join(cssTemplateDir, "rendit.css"),
  `/* RenDit UI v${version} — generated native CSS. Do not edit generated output. */\n${compiled.css}`,
);
fs.writeFileSync(
  path.join(engineDir, "extension-version.json"),
  `${JSON.stringify(
    {
      id: `${extensionPackage.publisher}.${extensionPackage.name}`,
      version: extensionPackage.version,
    },
    null,
    2,
  )}\n`,
);

console.log("Prepared RenDit SCSS and native CSS templates.");
