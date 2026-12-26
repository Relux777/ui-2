#!/usr/bin/env node
// Командная строка RenDit Code.
//
//   node rendit-code/cli.mjs build          — один раз собрать CSS
//   node rendit-code/cli.mjs watch          — собрать и следить за файлами
//   node rendit-code/cli.mjs dev [args]     — следить и параллельно запустить `next dev [args]`
//   node rendit-code/cli.mjs check <класс>  — показать CSS для классов (отладка)

import { execSync, spawn } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { createGenerator } from "./core/generator.mjs";
import { getEngineUpdateArgs } from "./core/package-manager.mjs";
import { selectPrompt } from "./core/prompt.mjs";
import { createEngine } from "./index.mjs";

const ROOT = process.cwd();
const [command = "build", ...args] = process.argv.slice(2);
const EXTENSION_ID = "rendit.rendit-code";
const enginePackage = JSON.parse(
  fs.readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);
const extensionInfoPath = new URL("./extension-version.json", import.meta.url);
const extensionInfo = fs.existsSync(extensionInfoPath)
  ? JSON.parse(fs.readFileSync(extensionInfoPath, "utf8"))
  : null;

if (command === "--version" || command === "-v") {
  console.log(`RenDit Code v${enginePackage.version}`);
  process.exit(0);
}

if (command === "--help" || command === "-h") {
  console.log(`RenDit Code

Usage:
  rendit dev                 Build CSS, watch files and run Next.js
  rendit build               Build CSS once
  rendit watch               Build CSS and watch files
  rendit check <classes...>  Print CSS for the supplied classes
  rendit update [--engine] [--vscode]
  rendit --version`);
  process.exit(0);
}

async function update() {
  console.log(`RenDit Code v${enginePackage.version}`);
  if (extensionInfo)
    console.log(
      `VS Code extension ${extensionInfo.id} v${extensionInfo.version}`,
    );
  const hasEngine = args.includes("--engine");
  const hasVscode = args.includes("--vscode");
  const hasAll = args.includes("--all");
  if ([hasEngine, hasVscode, hasAll].filter(Boolean).length > 1 && !hasAll)
    throw new Error("Используйте --all или выберите один компонент.");

  let selection;
  if (hasAll) selection = "all";
  else if (hasEngine) selection = "engine";
  else if (hasVscode) selection = "vscode";
  else {
    selection = await selectPrompt("Что обновить?", [
      { label: "Движок + расширение VS Code (рекомендуем)", value: "all" },
      { label: "Движок RenDit Code", value: "engine" },
      { label: "Расширение VS Code", value: "vscode" },
    ]);
  }
  const wantsEngine = selection === "engine" || selection === "all";
  const wantsVscode = selection === "vscode" || selection === "all";

  if (wantsEngine) {
    const manager = detectPackageManager(ROOT);
    const commandLine = getEngineUpdateArgs(manager);
    console.log("Обновляю RenDit Code до последней версии…");
    runCommandChecked(manager, commandLine, ROOT);
  }

  if (wantsVscode) {
    console.log(
      `Обновляю расширение ${EXTENSION_ID} через VS Code Marketplace…`,
    );
    try {
      execSync(`code --install-extension ${EXTENSION_ID} --force`, {
        cwd: ROOT,
        stdio: "inherit",
      });
    } catch (error) {
      throw new Error(
        "Не удалось обновить расширение. Убедитесь, что VS Code CLI доступен как `code` и расширение опубликовано в Marketplace.",
        { cause: error },
      );
    }
  }

  console.log("✓ Обновление завершено.");
}

function detectPackageManager(root) {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  );
  const declared = pkg.packageManager?.split("@")[0];
  if (["npm", "pnpm", "yarn", "bun"].includes(declared)) return declared;
  for (const [lock, manager] of [
    ["pnpm-lock.yaml", "pnpm"],
    ["yarn.lock", "yarn"],
    ["bun.lockb", "bun"],
    ["bun.lock", "bun"],
  ]) {
    if (fs.existsSync(path.join(root, lock))) return manager;
  }
  return "npm";
}

function runCommandChecked(command, args, cwd) {
  try {
    execSync(`${command} ${args.join(" ")}`, {
      cwd,
      stdio: "inherit",
    });
  } catch (error) {
    if (typeof error.status === "number")
      throw new Error(`${command} завершился с кодом ${error.status}.`, {
        cause: error,
      });
    throw error;
  }
}

if (command === "update") {
  try {
    await update();
  } catch (error) {
    console.error(`✖ ${error.message}`);
    process.exitCode = 1;
  }
} else {
  const engine = await createEngine(ROOT);

  switch (command) {
    case "build":
      await engine.build();
      break;

    case "watch":
      await engine.build();
      engine.watch();
      break;

    case "dev": {
      await engine.build();
      const stop = engine.watch();
      const require = createRequire(path.join(ROOT, "package.json"));
      const nextBin = require.resolve("next/dist/bin/next");
      const child = spawn(process.execPath, [nextBin, "dev", ...args], {
        cwd: ROOT,
        stdio: "inherit",
      });

      const shutdown = (signal) => {
        stop();
        if (!child.killed) child.kill(signal);
      };
      process.on("SIGINT", () => shutdown("SIGINT"));
      process.on("SIGTERM", () => shutdown("SIGTERM"));
      child.on("exit", (code) => {
        stop();
        process.exit(code ?? 0);
      });
      break;
    }

    case "check": {
      await engine.build();
      const { config } = engine;
      const generator = createGenerator(config.theme, config);
      const { css } = generator.generate(args);
      for (const c of args)
        if (!generator.isValid(c)) console.log(`✖ не утилита: ${c}`);
      console.log(css);
      break;
    }

    default:
      console.error(`Неизвестная команда: ${command}. Используйте --help.`);
      process.exit(1);
  }
}
