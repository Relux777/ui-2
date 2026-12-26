import { execSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

export const EXTENSION_ID = "rendit.rendit-code";

export function detectPackageManager(root, packageJson = {}) {
  const declared = packageJson.packageManager?.split("@")[0];
  if (["npm", "pnpm", "yarn", "bun"].includes(declared)) return declared;
  for (const [lockFile, manager] of [
    ["pnpm-lock.yaml", "pnpm"],
    ["yarn.lock", "yarn"],
    ["bun.lockb", "bun"],
    ["bun.lock", "bun"],
  ]) {
    if (fs.existsSync(path.join(root, lockFile))) return manager;
  }
  return "npm";
}

export function resolveEnginePackageDir(fromDir) {
  if (process.env.RENDIT_ENGINE_PACKAGE_DIR) {
    const configured = path.resolve(process.env.RENDIT_ENGINE_PACKAGE_DIR);
    if (fs.existsSync(path.join(configured, "package.json"))) return configured;
  }

  try {
    const require = createRequire(path.join(fromDir, "package.json"));
    return path.dirname(require.resolve("rendit-engine/package.json"));
  } catch {
    const workspacePath = path.resolve(fromDir, "..", "..", "rendit-code");
    if (fs.existsSync(path.join(workspacePath, "package.json")))
      return workspacePath;
    throw new Error(
      "Не найден пакет RenDit. Проверьте установку create-rendit и повторите команду.",
    );
  }
}

export function locateAppLayout(root) {
  for (const relativePath of [
    "src/app/layout.tsx",
    "src/app/layout.jsx",
    "src/app/layout.js",
    "app/layout.tsx",
    "app/layout.jsx",
    "app/layout.js",
  ]) {
    const file = path.join(root, relativePath);
    if (fs.existsSync(file)) return file;
  }
  return null;
}

export function scaffoldProject({
  root,
  enginePackageDir,
  mode,
  style = "css",
  skipInstall = false,
  log = console.log,
}) {
  if (!["engine-vscode", "engine", "vscode"].includes(mode))
    throw new Error(`Неизвестный режим установки: ${mode}`);
  if (!["scss", "css"].includes(style))
    throw new Error(`Неизвестный вариант стилей: ${style}`);

  const packageFile = path.join(root, "package.json");
  if (!fs.existsSync(packageFile))
    throw new Error("В выбранной папке не найден package.json.");

  const packageJson = JSON.parse(fs.readFileSync(packageFile, "utf8"));
  const enginePackage = JSON.parse(
    fs.readFileSync(path.join(enginePackageDir, "package.json"), "utf8"),
  );
  const hasEngine = mode !== "vscode";
  const hasVscode = mode !== "engine";

  if (!hasEngine) {
    installMarketplaceExtension(root, log);
    return { packageManager: null, style, hasEngine, hasVscode };
  }

  if (!packageJson.dependencies?.next && !packageJson.devDependencies?.next)
    throw new Error(
      "Установка движка поддерживает Next.js-проекты с App Router.",
    );
  if (!locateAppLayout(root))
    throw new Error(
      "В проекте не найден App Router layout (`app/layout.*` или `src/app/layout.*`).",
    );

  if (fs.existsSync(path.join(root, "rendit.config.mjs")))
    throw new Error(
      "В проекте уже есть rendit.config.mjs. Он не был изменён. Используйте `npx rendit update` для обновления движка.",
    );

  const appRoot = fs.existsSync(path.join(root, "src", "app"))
    ? "src"
    : fs.existsSync(path.join(root, "app"))
      ? ""
      : "src";
  const sourceDir = appRoot ? `${appRoot}/assets` : "assets";
  const styleDir = style === "scss" ? "scss" : "css";
  const templateDir = path.join(enginePackageDir, "templates", styleDir);
  if (!fs.existsSync(templateDir))
    throw new Error(
      `Не найден шаблон RenDit ${style.toUpperCase()}: ${templateDir}`,
    );

  const templateEntry = style === "scss" ? "RenDit_UI.scss" : "rendit.css";
  const templateTokens =
    style === "scss"
      ? `${sourceDir}/scss/settings/_index.scss`
      : `${sourceDir}/css/rendit.css`;
  const output = `${sourceDir}/${styleDir}/generated/rendit-code.css`;
  const copied = copyTemplate(
    templateDir,
    path.join(root, sourceDir, styleDir),
  );
  const config = createConfig({
    content: appRoot || "app",
    output,
    tokens: templateTokens,
    style,
  });
  fs.writeFileSync(path.join(root, "rendit.config.mjs"), config, {
    flag: "wx",
  });

  packageJson.devDependencies ??= {};
  if (
    !packageJson.dependencies?.["rendit-engine"] &&
    !packageJson.devDependencies["rendit-engine"]
  )
    packageJson.devDependencies["rendit-engine"] = `^${enginePackage.version}`;
  if (
    style === "scss" &&
    !packageJson.dependencies?.sass &&
    !packageJson.devDependencies.sass
  )
    packageJson.devDependencies.sass = "^1.108.0";

  const originalScripts = packageJson.scripts ?? {};
  packageJson.scripts = { ...originalScripts };
  preserveAndSetScript(packageJson.scripts, "dev", "rendit dev", "next dev");
  preserveAndSetScript(
    packageJson.scripts,
    "build",
    "rendit build && next build",
    "next build",
  );
  packageJson.scripts.start ??= "next start";
  fs.writeFileSync(packageFile, `${JSON.stringify(packageJson, null, 2)}\n`);

  const layout = locateAppLayout(root);
  if (layout) {
    addStylesheetImports({
      file: layout,
      root,
      sourceDir,
      styleDir,
      templateEntry,
      output,
    });
  } else {
    log(
      "⚠ Не нашёл App Router layout. Подключите базовый и сгенерированный CSS вручную.",
    );
  }

  if (copied.skipped.length) {
    log(
      `ℹ Существующие файлы оставлены без изменений: ${copied.skipped.join(", ")}`,
    );
  }

  const packageManager = detectPackageManager(root, packageJson);
  if (!skipInstall) installDependencies(root, packageManager);

  if (hasVscode) {
    try {
      installMarketplaceExtension(root, log);
    } catch (error) {
      log(
        `⚠ Движок установлен, но расширение не установлено: ${error.message}`,
      );
      log(
        `  Когда расширение появится в Marketplace, запустите: npx rendit update --vscode`,
      );
    }
  }

  log(`✓ RenDit Code подключён (${style.toUpperCase()}).`);
  log(
    `  Следующая сборка: ${packageManager === "npm" ? "npm" : packageManager} run dev`,
  );
  log(`  Обновление: npx rendit update`);

  return { packageManager, style, hasEngine, hasVscode, copied };
}

function createConfig({ content, output, tokens, style }) {
  const generatedDir = path.posix.dirname(output);
  const scss = style === "scss";
  return `/** @type {import("rendit-engine").RenDitConfig} */
export default {
  content: ["${content}"],
  output: "${output}",
  tokens: "${tokens}",
  screensOutput: ${scss ? `"${generatedDir}/_screens.scss"` : "null"},
  versionOutput: ${scss ? `"${generatedDir}/_version.scss"` : "null"},
  screens: {
    sm: "620px",
    md: "770px",
    lg: "990px",
    xl: "1200px",
    "2xl": "1400px",
  },
  safelist: [],
};
`;
}

function copyTemplate(source, destination) {
  const skipped = [];
  fs.mkdirSync(destination, { recursive: true });

  const copy = (from, to, relative = "") => {
    for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
      const sourcePath = path.join(from, entry.name);
      const relativePath = path.join(relative, entry.name);
      const destinationPath = path.join(to, entry.name);
      if (entry.isDirectory()) {
        copy(sourcePath, destinationPath, relativePath);
      } else if (fs.existsSync(destinationPath)) {
        skipped.push(relativePath);
      } else {
        fs.mkdirSync(path.dirname(destinationPath), { recursive: true });
        fs.copyFileSync(sourcePath, destinationPath);
      }
    }
  };
  copy(source, destination);
  return { skipped };
}

function preserveAndSetScript(scripts, key, value, fallback) {
  const previous = scripts[key];
  if (previous && previous !== value) {
    let backup = `next:${key}`;
    let suffix = 2;
    while (scripts[backup]) backup = `next:${key}:${suffix++}`;
    scripts[backup] = previous || fallback;
  }
  scripts[key] = value;
}

function addStylesheetImports({
  file,
  root,
  sourceDir,
  styleDir,
  templateEntry,
  output,
}) {
  let contents = fs.readFileSync(file, "utf8");
  const relativeSpecifier = (target) => {
    let value = path.relative(path.dirname(file), path.join(root, target));
    value = value.split(path.sep).join("/");
    return value.startsWith(".") ? value : `./${value}`;
  };
  const imports = [
    relativeSpecifier(`${sourceDir}/${styleDir}/${templateEntry}`),
    relativeSpecifier(output),
  ];
  const missing = imports.filter(
    (specifier) =>
      !contents.includes(`"${specifier}"`) &&
      !contents.includes(`'${specifier}'`),
  );
  if (!missing.length) return;
  const statements = `${missing.map((specifier) => `import "${specifier}";`).join("\n")}\n`;
  const directive = contents.match(
    /^(?:\uFEFF)?(["']use (?:client|server)["'];?[ \t]*\r?\n)/,
  );
  if (directive) {
    const insertionPoint = directive[0].length;
    contents =
      contents.slice(0, insertionPoint) +
      statements +
      contents.slice(insertionPoint);
  } else {
    contents = `${statements}${contents}`;
  }
  fs.writeFileSync(file, contents);
}

function installDependencies(root, packageManager) {
  try {
    execSync(`${packageManager} install`, {
      cwd: root,
      stdio: "inherit",
    });
  } catch (error) {
    if (typeof error.status === "number")
      throw new Error(
        `${packageManager} install завершился с кодом ${error.status}.`,
        { cause: error },
      );
    throw error;
  }
}

function installMarketplaceExtension(root, log) {
  log(`Устанавливаю расширение ${EXTENSION_ID} из VS Code Marketplace…`);
  try {
    execSync(`code --install-extension ${EXTENSION_ID} --force`, {
      cwd: root,
      stdio: "inherit",
    });
  } catch (error) {
    throw new Error(
      "Проверьте, что установлен VS Code, доступна команда `code`, а расширение опубликовано в Marketplace.",
      { cause: error },
    );
  }
}
