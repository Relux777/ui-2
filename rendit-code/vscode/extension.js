// RenDit Code IntelliSense — расширение VS Code. Точка входа: только регистрация провайдеров
// и общая инициализация. Логика разложена по src/*.js.
//
// Что делает:
//   • автодополнение классов и вариантов в className="…", class="…", cn("…") и т.п. — с коротким
//     описанием каждого класса (pb-4 → padding-bottom: 4px) и понятной подписью вариантов;
//   • при наведении на класс — CSS, который сгенерирует движок;
//   • образцы цвета рядом с bg-…, text-…, border-… (значения токенов светлой темы);
//   • опциональная проверка классов (renditCode.validateClasses).
//
// Своих правил у расширения нет: оно загружает движок проекта (rendit-code/core) и спрашивает его.
// Сборка и установка — node rendit-code/vscode/install.mjs.
const vscode = require("vscode");
const state = require("./src/state");
const { LANGUAGES, TRIGGER_CHARS } = require("./src/config");
const {
  findRoots,
  reloadAll,
  onConfigChange,
  projectFor,
} = require("./src/project");
const { completionProvider } = require("./src/completion");
const { hoverProvider } = require("./src/hover");
const { colorProvider } = require("./src/color");
const { registerDiagnostics } = require("./src/diagnostics");

const SELECTOR = LANGUAGES.map((language) => ({ language, scheme: "file" }));

// Прогреваем движок только для проекта активного файла: в монорепозитории
// не тратим время на остальные проекты — они загрузятся лениво при первом обращении.
async function warmActiveProject() {
  const active = vscode.window.activeTextEditor?.document;
  if (active) await projectFor(active);
}

async function activate(context) {
  state.log = vscode.window.createOutputChannel("RenDit Code");
  state.diagnostics =
    vscode.languages.createDiagnosticCollection("rendit-code");

  await findRoots();

  context.subscriptions.push(
    state.log,
    state.diagnostics,
    vscode.languages.registerCompletionItemProvider(
      SELECTOR,
      completionProvider,
      ...TRIGGER_CHARS,
    ),
    vscode.languages.registerHoverProvider(SELECTOR, hoverProvider),
    vscode.languages.registerColorProvider(SELECTOR, colorProvider),
    vscode.commands.registerCommand("renditCode.reload", async () => {
      await reloadAll();
      void warmActiveProject();
      vscode.window.setStatusBarMessage(
        "RenDit Code: конфиг и токены перезагружены",
        3000,
      );
    }),
    // Добавили или убрали папку в workspace — пересобрать список проектов.
    vscode.workspace.onDidChangeWorkspaceFolders(async () => {
      await reloadAll();
      void warmActiveProject();
    }),
  );

  registerDiagnostics(context);

  // Конфиг движка, токены или сам движок изменились — сбросить кэш проекта.
  for (const pattern of [
    "**/{rendit.config.mjs,*.scss,*.css,package.json}",
    "**/rendit-code/core/*.mjs",
    "**/node_modules/rendit-engine/core/*.mjs",
  ]) {
    const watcher = vscode.workspace.createFileSystemWatcher(pattern);
    context.subscriptions.push(
      watcher,
      watcher.onDidChange(onConfigChange),
      watcher.onDidCreate(onConfigChange),
      watcher.onDidDelete(onConfigChange),
    );
  }

  void warmActiveProject();
}

function deactivate() {
  state.diagnostics?.clear();
  state.diagnostics?.dispose();
  state.diagnostics = null;
}

module.exports = { activate, deactivate };
