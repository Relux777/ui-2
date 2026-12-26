// Интеграционные тесты автодополнения: запускаем расширение с mock-ом vscode
// и проверяем provideCompletionItems на разных вводах.

import assert from "node:assert/strict";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import Module, { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { before, test } from "node:test";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { createMockVscode } = require("../test-mock/vscode.cjs");
const vscode = createMockVscode();

// Перехват require("vscode") внутри расширения → mock.
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === "vscode") return vscode;
  return originalLoad.call(this, request, parent, isMain);
};

const { activate } = require("../extension.js");
const { classStrings } = require("../src/context.js");
const { resolveCoreDir } = require("../src/project.js");

// ui-2 (папка с rendit.config.mjs) — на два уровня выше test/.
const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);

let provider;

before(async () => {
  vscode.__setFindRoots([{ fsPath: path.join(ROOT, "rendit.config.mjs") }]);
  await activate({ subscriptions: [] });
  provider = vscode.__getProviders().completion;
});

function docWith(text) {
  const lines = text.split("\n");
  return {
    uri: { fsPath: path.join(ROOT, "src", "app", "page.tsx"), scheme: "file" },
    languageId: "typescriptreact",
    offsetAt(pos) {
      let off = 0;
      for (let i = 0; i < pos.line; i++) off += lines[i].length + 1;
      return off + pos.character;
    },
    positionAt(off) {
      let acc = 0;
      for (let i = 0; i < lines.length; i++) {
        const len = lines[i].length + 1;
        if (acc + len > off) return new vscode.Position(i, off - acc);
        acc += len;
      }
      return new vscode.Position(
        lines.length - 1,
        lines[lines.length - 1].length,
      );
    },
    getText(range) {
      if (!range) return text;
      return text.slice(this.offsetAt(range.start), this.offsetAt(range.end));
    },
    lineAt(n) {
      return { text: lines[n] };
    },
    version: 1,
    isClosed: false,
  };
}

// typed — сколько символов введено после открывающей кавычки className=".
async function suggest(typed) {
  const snippet = `<div className="${typed}">x</div>`;
  const doc = docWith(snippet);
  const quote = snippet.indexOf('className="') + 'className="'.length;
  const pos = new vscode.Position(0, quote + typed.length);
  const result = await provider.provideCompletionItems(doc, pos);
  return result ? result.items : null;
}

test('className="" — сразу все классы', async () => {
  const items = await suggest("");
  assert.ok(
    items && items.length > 9000,
    `ожидалось >9000, получено ${items?.length}`,
  );
});

test('className="p" — префиксные классы сверху, p-4 раньше gap-4', async () => {
  const items = await suggest("p");
  assert.ok(items.length > 0);
  assert.ok(items[0].label.startsWith("p"), `первый: ${items[0].label}`);
  const p4 = items.findIndex((i) => i.label === "p-4");
  const gap = items.findIndex((i) => i.label === "gap-4");
  assert.ok(p4 >= 0);
  assert.ok(gap === -1 || p4 < gap, "p-4 должен идти раньше gap-4");
});

test('className="pb" — только pb-*, с описанием padding-bottom', async () => {
  const items = await suggest("pb");
  const pb4 = items.find((i) => i.label === "pb-4");
  assert.ok(pb4);
  assert.equal(pb4.detail, "padding-bottom: 4px");
  assert.ok(
    !items.some((i) => i.label === "px-4"),
    "px-4 не должен попасть при запросе pb",
  );
});

test('className="padding" — pb-* и p-* по CSS-свойству', async () => {
  const items = await suggest("padding");
  assert.ok(items.some((i) => i.label === "pb-4"));
  assert.ok(items.some((i) => i.label === "p-4"));
});

test('className="padding-bottom" — pb-* по свойству', async () => {
  const items = await suggest("padding-bottom");
  assert.ok(items.some((i) => i.label === "pb-4"));
});

test("после пробела — список для следующего класса", async () => {
  const items = await suggest("flex ");
  assert.ok(items && items.length > 9000, `получено ${items?.length}`);
  assert.ok(items.some((i) => i.label === "bg-primary"));
});

test('className="flex bg" — следующий класс фильтруется по bg', async () => {
  const items = await suggest("flex bg");
  assert.ok(items && items.length > 0);
  assert.ok(items[0].label.startsWith("bg-"), `первый: ${items[0].label}`);
  assert.ok(items.some((i) => i.label === "bg-primary"));
});

test("className={['flex', 'gap-10']} — подсказки во второй строке массива", async () => {
  const snippet = `<div className={["flex", "gap-10"].join(" ")} />`;
  const doc = docWith(snippet);
  const at = snippet.indexOf('"gap-10"') + 5; // курсор сразу после "gap-
  const result = await provider.provideCompletionItems(
    doc,
    new vscode.Position(0, at),
  );
  const items = result?.items ?? null;
  assert.ok(items && items.length > 0);
  assert.ok(items.some((i) => i.label === "gap-4"));
});

test("варианты подписаны: hover:", async () => {
  const items = await suggest("hover:");
  assert.ok(items.length > 9000);
  assert.ok(items[0].label.startsWith("hover:"));
});

test('className="h" — вариант hover: присутствует', async () => {
  const items = await suggest("h");
  assert.ok(items.some((i) => i.label === "hover:"));
});

test("вне className — списка нет", async () => {
  const doc = docWith(`const x = 42;`);
  const pos = new vscode.Position(0, 12);
  const result = await provider.provideCompletionItems(doc, pos);
  assert.equal(result, null);
});

test("const linkClassName — подсказки работают в строке переменной", async () => {
  const snippet =
    "const linkClassName = 'flex justify-between text-foreground-muted px-10 transition-colors hover:text-foreground hover:border-foreground/30';";
  const typed = "hover:text-fore";
  const doc = docWith(snippet);
  const pos = new vscode.Position(0, snippet.indexOf(typed) + typed.length);
  const result = await provider.provideCompletionItems(doc, pos);
  const items = result?.items ?? [];

  assert.ok(items.some((item) => item.label === "hover:text-foreground"));
  assert.ok(result.items[0].range);
  assert.equal(doc.getText(result.items[0].range), typed);
});

test("обычная строковая переменная не запускает подсказки", async () => {
  const snippet = `const linkText = "flex";`;
  const doc = docWith(snippet);
  const pos = new vscode.Position(0, snippet.indexOf('"flex"') + 5);
  const result = await provider.provideCompletionItems(doc, pos);
  assert.equal(result, null);
});

test("classStrings: строки из массива и из cn()", () => {
  const source = `<div className={["flex", "gap-10"].join(" ")} /><div className="p-4" /> const linkClassName = "hover:bg-primary";`;
  const strings = classStrings(source);
  const values = strings.map((s) => s.value);
  assert.ok(values.includes("flex"));
  assert.ok(values.includes("gap-10"));
  assert.ok(values.includes("p-4"));
  assert.ok(values.includes("hover:bg-primary"));
  const variable = strings.find((s) => s.value === "hover:bg-primary");
  assert.equal(
    source.slice(variable.start, variable.start + variable.value.length),
    variable.value,
  );
});

test("package.json: подсказки внутри строк включены для всех языков", () => {
  const pkg = JSON.parse(
    readFileSync(new URL("../package.json", import.meta.url), "utf8"),
  );
  const defaults = pkg.contributes.configurationDefaults;
  assert.ok(defaults, "нужен contributes.configurationDefaults");
  for (const language of [
    "typescriptreact",
    "javascriptreact",
    "typescript",
    "javascript",
    "html",
    "markdown",
    "mdx",
    "vue",
    "svelte",
    "astro",
  ]) {
    // VS Code в configurationDefaults принимает плоские ключи через точку
    const quick = defaults[`[${language}]`]?.["editor.quickSuggestions"];
    assert.ok(quick, `нет настроек для ${language}`);
    assert.equal(quick.strings, true, `${language}: strings должно быть true`);
    assert.equal(quick.other, true, `${language}: other должно быть true`);
  }
});

test('className="margin-right" — подсказывает mr-*', async () => {
  const items = await suggest("margin-right");
  assert.ok(items && items.length > 0, "по CSS-свойству должен быть список");
  assert.ok(items.some((i) => i.label === "mr-4"));
});

// Грубая имитация фильтра VS Code: пункт остаётся, если набранный текст (в item.range)
// совпадает с filterText как подпоследовательность.
function fuzzyMatch(typed, filter) {
  if (!typed) return true;
  const t = typed.toLowerCase();
  const f = filter.toLowerCase();
  let i = 0;
  for (const ch of t) {
    i = f.indexOf(ch, i);
    if (i === -1) return false;
    i++;
  }
  return true;
}

function surviving(items, doc) {
  return items.filter((item) =>
    fuzzyMatch(
      item.range ? doc.getText(item.range) : "",
      item.filterText ?? item.label,
    ),
  );
}

test('class="margin-left — пункты не отфильтровываются VS Code', async () => {
  const snippet = `<div class ="margin-left">`;
  const doc = docWith(snippet);
  const pos = new vscode.Position(0, snippet.indexOf('"margin-left"') + 12);
  const result = await provider.provideCompletionItems(doc, pos);
  const items = result?.items ?? [];
  assert.ok(items.length > 0, "провайдер ничего не вернул");
  const alive = surviving(items, doc);
  assert.ok(alive.length > 0, "после фильтра VS Code список пуст");
  assert.ok(
    alive.some((i) => i.label === "ml-4"),
    "нет ml-4",
  );
  const ml = items.find((i) => i.label === "ml-4");
  assert.ok(
    ml.filterText.includes("margin-left"),
    `filterText должен содержать свойство: ${ml.filterText}`,
  );
});

test('className="padding-bottom" — пункты проходят фильтр VS Code', async () => {
  const items = await suggest("padding-bottom");
  const alive = surviving(
    items,
    docWith(`<div className="padding-bottom">x</div>`),
  );
  assert.ok(alive.some((i) => i.label === "pb-4"));
});

test('className="margin" — m-* и mr-* по CSS-свойству', async () => {
  const items = await suggest("margin");
  assert.ok(items.some((i) => i.label === "m-4"));
  assert.ok(items.some((i) => i.label === "mr-4"));
});

test("resolveCoreDir: движок проекта важнее встроенного", () => {
  const tmp = mkdtempSync(path.join(os.tmpdir(), "rendit-core-"));
  try {
    const project = path.join(tmp, "project");
    const extensionDir = path.join(tmp, "extension");
    const projectCore = path.join(project, "rendit-code", "core");
    const packageCore = path.join(
      project,
      "node_modules",
      "rendit-engine",
      "core",
    );
    const bundled = path.join(extensionDir, "engine");

    mkdirSync(projectCore, { recursive: true });
    mkdirSync(packageCore, { recursive: true });
    mkdirSync(bundled, { recursive: true });
    writeFileSync(path.join(projectCore, "config.mjs"), "");
    writeFileSync(path.join(packageCore, "config.mjs"), "");
    writeFileSync(path.join(bundled, "config.mjs"), "");

    // проект со своим движком — берём его
    assert.equal(resolveCoreDir(project, extensionDir), projectCore);
    rmSync(path.join(projectCore, "config.mjs"));
    // установленный npm-пакет используется перед встроенной копией
    assert.equal(resolveCoreDir(project, extensionDir), packageCore);
    // движка в проекте нет — встроенный
    assert.equal(
      resolveCoreDir(path.join(tmp, "empty"), extensionDir),
      bundled,
    );
    // нет ни того, ни другого — null
    assert.equal(
      resolveCoreDir(path.join(tmp, "empty"), path.join(tmp, "nofx")),
      null,
    );
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});
