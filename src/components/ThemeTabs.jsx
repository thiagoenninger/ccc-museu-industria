import { THEMES } from "../data/themes";

import styles from "./ThemeTabs.module.css";

export function ThemeTabs({ active, onChange }) {
  const onKeyDown = (event) => {
    const index = THEMES.findIndex((t) => t.id === active);
    const last = THEMES.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onChange(THEMES[next].id);
    event.currentTarget.querySelectorAll('[role="tab"]')[next].focus();
  };

  return (
    <div
      className={styles.tabs}
      role="tablist"
      aria-label="Temas"
      onKeyDown={onKeyDown}
    >
      <span
        className={styles.indicator}
        style={{
          transform: `translateX(${THEMES.findIndex((t) => t.id === active) * 100}%)`,
        }}
        aria-hidden="true"
      />
      {THEMES.map((theme, index) => (
        <button
          key={theme.id}
          id={`aba-${theme.id}`}
          type="button"
          role="tab"
          className={styles.tab}
          aria-selected={theme.id === active}
          aria-controls="painel-tema"
          tabIndex={theme.id === active ? 0 : -1}
          onClick={() => onChange(theme.id)}
        >
          <span className={`${styles.number} type-eyebrow`} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className={styles.name}>{theme.name}</span>
        </button>
      ))}
    </div>
  );
}
