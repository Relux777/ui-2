#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolveEnginePackageDir, scaffoldProject } from "./lib/setup.mjs";

const cliDir = path.dirname(fileURLToPath(import.meta.url));
const cliPackage = JSON.parse(
  fs.readFileSync(path.join(cliDir, "package.json"), "utf8"),
);
const args = process.argv.slice(2);

function optionValue(name) {
  const index = args.indexOf(name);
  if (index < 0) return null;
  const value = args[index + 1];
  if (!value || value.startsWith("--"))
    throw new Error(`Для ${name} нужно указать значение.`);
  return value;
}

function printHelp() {
  console.log(`create-rendit v${cliPackage.version}

Интерактивная установка RenDit Code в Next.js App Router.

Использование:
  npm create rendit@latest
  pnpm create rendit@latest
  yarn create rendit                  (Yarn Classic)
  yarn dlx create-rendit@latest       (Yarn Berry)
  bunx create-rendit@latest
  npm create rendit@latest -- --engine-only
  npm create rendit@latest -- --vscode-only
  npm create rendit@latest -- --style css
  npm create rendit@latest -- --style scss --yes
  npm create rendit@latest -- --dir ../my-app

Параметры:
  --engine-only       Установить только движок
  --vscode-only       Установить только расширение VS Code
  --no-vscode         Установить движок без расширения
  --style <css|scss>  Выбрать формат базовых стилей
  --dir <path>        Указать папку проекта
  --yes               Не задавать вопросы, использовать рекомендуемые параметры
  --skip-install      Записать конфигурацию, не устанавливая npm-пакеты
  --help              Показать справку`);
}

async function main() {
  if (args.includes("--help") || args.includes("-h")) {
    printHelp();
    return;
  }
  if (args.includes("--version") || args.includes("-v")) {
    console.log(`create-rendit v${cliPackage.version}`);
    return;
  }

  const root = path.resolve(process.cwd(), optionValue("--dir") ?? ".");
  const enginePackageDir = resolveEnginePackageDir(cliDir);
  const enginePackage = JSON.parse(
    fs.readFileSync(path.join(enginePackageDir, "package.json"), "utf8"),
  );
  const extensionInfoPath = path.join(
    enginePackageDir,
    "extension-version.json",
  );
  const extensionManifestPath = path.join(
    enginePackageDir,
    "vscode",
    "package.json",
  );
  const extensionInfo = fs.existsSync(extensionInfoPath)
    ? JSON.parse(fs.readFileSync(extensionInfoPath, "utf8"))
    : fs.existsSync(extensionManifestPath)
      ? (() => {
          const manifest = JSON.parse(
            fs.readFileSync(extensionManifestPath, "utf8"),
          );
          return {
            id: `${manifest.publisher}.${manifest.name}`,
            version: manifest.version,
          };
        })()
      : { id: "rendit.rendit-code", version: "unknown" };
  const { selectPrompt } = await import(
    pathToFileURL(path.join(enginePackageDir, "core", "prompt.mjs")).href
  );
  console.log("");
  console.log(`  RenDit setup  ·  create-rendit v${cliPackage.version}`);
  console.log(`  CSS engine   ·  rendit-engine v${enginePackage.version}`);
  console.log(
    `  VS Code      ·  ${extensionInfo.id} v${extensionInfo.version}`,
  );
  console.log(`  Project      ·  ${root}`);
  console.log("");

  const yes = args.includes("--yes");
  const noVscode = args.includes("--no-vscode");
  const engineOnly = args.includes("--engine-only");
  const vscodeOnly = args.includes("--vscode-only");
  if (engineOnly && vscodeOnly)
    throw new Error("Выберите либо --engine-only, либо --vscode-only.");

  let mode = vscodeOnly
    ? "vscode"
    : engineOnly || noVscode
      ? "engine"
      : yes
        ? "engine-vscode"
        : null;

  if (!mode) {
    const selected = await selectPrompt("Что установить?", [
      {
        label: "Движок + расширение VS Code (рекомендуем)",
        value: "engine-vscode",
      },
      { label: "Движок RenDit Code", value: "engine" },
      { label: "Только расширение VS Code", value: "vscode" },
    ]);
    mode = selected;
  }

  let style = optionValue("--style");
  if (style && !["css", "scss"].includes(style))
    throw new Error(`Неизвестный формат "${style}". Используйте css или scss.`);
  if (!style && mode !== "vscode") {
    style = yes
      ? "css"
      : await selectPrompt("Какой формат стилей подключить?", [
          { label: "RenDit CSS (современный CSS, без Sass)", value: "css" },
          { label: "RenDit SCSS (токены и стили на Sass)", value: "scss" },
        ]);
  }
  style ??= "css";

  scaffoldProject({
    root,
    enginePackageDir,
    mode,
    style,
    skipInstall: args.includes("--skip-install"),
  });
}

main().catch((error) => {
  console.error(`\n✖ ${error.message}\n`);
  process.exitCode = 1;
});
