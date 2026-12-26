import readline from "node:readline";

export async function selectPrompt(title, choices, { defaultIndex = 0 } = {}) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    console.log(title);
    choices.forEach((choice, index) => {
      console.log(`  ${index + 1}. ${choice.label}`);
    });
    console.log(`Неинтерактивный запуск: выбран вариант ${defaultIndex + 1}.`);
    return choices[defaultIndex].value;
  }

  let selected = defaultIndex;
  const render = (initial = false) => {
    if (!initial) process.stdout.write(`\u001b[${choices.length + 2}A\u001b[J`);
    process.stdout.write(`${title}\n`);
    choices.forEach((choice, index) => {
      const marker = index === selected ? "›" : " ";
      process.stdout.write(`  ${marker} ${choice.label}\n`);
    });
    process.stdout.write("  Стрелки ↑/↓ · Enter — выбрать\n");
  };

  readline.emitKeypressEvents(process.stdin);
  const wasRaw = process.stdin.isRaw;
  process.stdin.setRawMode(true);
  process.stdin.resume();
  render(true);

  return new Promise((resolve, reject) => {
    const finish = (error) => {
      process.stdin.off("keypress", onKeypress);
      if (process.stdin.isTTY) process.stdin.setRawMode(Boolean(wasRaw));
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(choices[selected].value);
    };
    const onKeypress = (_character, key = {}) => {
      if (key.ctrl && key.name === "c") {
        finish(new Error("Выбор отменён."));
        return;
      }
      if (key.name === "up")
        selected = (selected - 1 + choices.length) % choices.length;
      else if (key.name === "down") selected = (selected + 1) % choices.length;
      else if (key.name === "return") {
        finish();
        return;
      } else {
        return;
      }
      render();
    };
    process.stdin.on("keypress", onKeypress);
  });
}
