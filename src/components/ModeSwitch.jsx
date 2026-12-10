import styles from "./ModeSwitch.module.css";

const OPTIONS = [
  { value: "hoje", label: "Cubatão hoje" },
  { value: "possibilidades", label: "Possibilidades" },
];

export function ModeSwitch({ mode, onChange }) {
  return (
    <div
      className={styles.group}
      role="group"
      aria-label="Comparar hoje e possibilidades"
      data-mode={mode}
    >
      <span className={styles.thumb} aria-hidden="true" />
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={styles.option}
          aria-pressed={option.value === mode}
          onClick={() => onChange(option.value)}
        >
          <span className={styles.mark} aria-hidden="true" />
          {option.label}
        </button>
      ))}
    </div>
  );
}
