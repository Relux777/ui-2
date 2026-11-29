// Проверка классов (renditCode.validateClasses): неизвестные классы — как предупреждения.
// Раньше функция не была нигде подключена; теперь слушает открытие/изменение/сохранение документов.
const vscode = require("vscode");
const state = require("./state");
const { isClassDocument } = require("./config");
const { projectFor } = require("./project");
const { classStrings } = require("./context");

async function updateDiagnostics(doc) {
  if (doc.isClosed || !isClassDocument(doc)) return;

  const enabled = vscode.workspace
    .getConfiguration("renditCode")
    .get("validateClasses", false);
  if (!enabled) {
    state.diagnostics?.delete(doc.uri);
    return;
  }

  const version = doc.version;
  const project = await projectFor(doc);
  if (!project || doc.isClosed || doc.version !== version) return;

  const result = [];
  const source = doc.getText();

  for (const { start, value } of classStrings(source)) {
    for (const match of value.matchAll(/\S+/g)) {
      const cls = match[0];
      // Не проверяем динамические классы и слишком длинные значения.
      if (!cls || cls.length > 256 || cls.includes("${") || cls.includes("}"))
        continue;
      if (project.generator.isValid(cls)) continue;

      const from = doc.positionAt(start + match.index);
      const to = doc.positionAt(start + match.index + cls.length);
      const diagnostic = new vscode.Diagnostic(
        new vscode.Range(from, to),
        `Неизвестный класс RenDit Code: "${cls}"`,
        vscode.DiagnosticSeverity.Warning,
      );
      diagnostic.source = "RenDit Code";
      diagnostic.code = "unknown-class";
      result.push(diagnostic);
    }
  }

  if (doc.version === version && !doc.isClosed) {
    state.diagnostics?.set(doc.uri, result);
  }
}

// Свой таймер на каждый документ: правка одного файла не отменяет проверку другого.
const timers = new Map();

function scheduleDiagnostics(doc) {
  const key = doc.uri.toString();
  clearTimeout(timers.get(key));
  timers.set(
    key,
    setTimeout(() => {
      timers.delete(key);
      void updateDiagnostics(doc);
    }, 400),
  );
}

// Документ закрыли — убрать таймер и старые предупреждения.
function clearDiagnostics(doc) {
  const key = doc.uri.toString();
  const timer = timers.get(key);
  if (timer) {
    clearTimeout(timer);
    timers.delete(key);
  }
  state.diagnostics?.delete(doc.uri);
}

// Подписки для проверки классов; собираются в activate().
function registerDiagnostics(context) {
  const onDoc = (doc) => void updateDiagnostics(doc);
  context.subscriptions.push(
    vscode.workspace.onDidOpenTextDocument(onDoc),
    vscode.workspace.onDidSaveTextDocument(onDoc),
    vscode.workspace.onDidChangeTextDocument((e) =>
      scheduleDiagnostics(e.document),
    ),
    vscode.workspace.onDidCloseTextDocument(clearDiagnostics),
  );
}

module.exports = { updateDiagnostics, registerDiagnostics };
