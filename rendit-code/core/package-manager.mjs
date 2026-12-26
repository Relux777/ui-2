export function getEngineUpdateArgs(manager) {
  const packageSpec = "rendit-engine@latest";

  switch (manager) {
    case "npm":
      return ["install", "--save-dev", packageSpec];
    case "pnpm":
      return ["add", "--save-dev", packageSpec];
    case "yarn":
    case "bun":
      return ["add", "--dev", packageSpec];
    default:
      throw new Error(`Неподдерживаемый пакетный менеджер: ${manager}`);
  }
}
