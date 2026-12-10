import { useEffect, useRef } from "react";
import styles from "./InactivityDialog.module.css";

export function InactivityDialog({ seconds, onContinue }) {
  const button = useRef(null);

  useEffect(() => {
    const before = document.activeElement;
    button.current?.focus({ preventScroll: true });
    return () => {
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, []);

  const onKeyDown = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Tab") button.current?.focus();
    else if (event.key !== "Shift") onContinue();
  };

  return (
    <div
      className={styles.scrim}
      onClick={onContinue}
      onWheel={onContinue}
      onKeyDown={onKeyDown}
    >
      <div
        className={styles.dialog}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="inat-titulo"
        aria-describedby="inat-texto"
      >
        <h2 id="inat-titulo" className="type-title-md">
          Você ainda está aí?
        </h2>
        <p id="inat-texto" className="type-body-touch">
          Esta tela volta ao início em
        </p>
        <p
          className={styles.count}
          role="timer"
          aria-label={`${seconds} segundos`}
        >
          {seconds}
        </p>
        <button ref={button} type="button" className={styles.button}>
          Continuar explorando
        </button>
        <p className={styles.hint}>Toque em qualquer ponto para continuar.</p>
      </div>
    </div>
  );
}
