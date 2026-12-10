let registro;

export function registrarOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((r) => {
        registro = r;
      })
      .catch((erro) => console.warn("Modo offline indisponível: ", erro));
  });
}

export function aplicarAtualizacaoPendente() {
  const espera = registro?.waiting;
  if (!espera) return;
  navigator.serviceWorker.addEventListener(
    "controllerchange",
    () => window.location.reload(),
    { once: true },
  );
  espera.postMessage("APLICAR_ATUALIZACAO");
}
