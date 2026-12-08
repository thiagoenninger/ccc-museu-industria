import { Icon } from "./Icon";
import styles from "./Header.module.css";

export function Header({ appearance, onToggleAppearance, onHome }) {
  const other = appearance === "galeria" ? "Papel" : "Galeria";
  return (
    <header className={styles.header}>
      <p className={`&{styles.brand} type-eyebrow`}>
        Museu da Indústria · Cubatão
      </p>
      <button
        type="button"
        className={styles.button}
        onClick={onToggleAppearance}
        aria-label={`Mudar para o tema ${other}`}
      >
        <span className={styles.swatch} aria-hidden="true" />
        <span className={styles.label}>Tema {other}</span>
      </button>
      {onHome && (
        <button
          type="button"
          className={`${styles.button} ${styles.home}`}
          onClick={onHome}
          aria-label="Voltar ao início"
        >
          <Icon name="home" />
          <span>Início</span>
        </button>
      )}
    </header>
  );
}
