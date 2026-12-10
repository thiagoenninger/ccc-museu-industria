export const DEFAULT_CONFIG = {
  idleSeconds: 120,
  warningSeconds: 20,
  defaultAppearance: "galeria",
};

export function readConfig(search) {
  const params = new URLSearchParams(search);
  const seconds = (key, fallback) => {
    const value = Number(params.get(key));
    return Number.isFinite(value) && value >= 5 && value <= 3600
      ? value
      : fallback;
  };
  const tema = params.get("tema");
  return {
    idleSeconds: seconds("inatividade", DEFAULT_CONFIG.idleSeconds),
    warningSeconds: seconds("aviso", DEFAULT_CONFIG.warningSeconds),
    defaultAppearance:
      tema === "papel" || tema === "galeria"
        ? tema
        : DEFAULT_CONFIG.defaultAppearance,
  };
}
