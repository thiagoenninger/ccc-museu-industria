import { useEffect, useRef, useState } from "react";
import { ACTIVE_IMAGES } from "../data/media-sources";
import { THEMES } from "../data/themes";

import { useReducedMotion } from "../hooks/useReducedMotion";
import { FutureSteps } from "./FutureSteps";
import { Icon } from "./Icon";
import { Media } from "./Media";
import styles from "./ThemeSelect.module.css";

export function ThemeSelect({ onSelect }) {
  const [chosen, setChosen] = useState(null);
  const reduced = useReducedMotion();
  const timer = useRef(undefined);
  const title = useRef(null);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    return () => window.clearTimeout(timer.current);
  }, []);

  const choose = (id, tile) => {
    window.clearTimeout(timer.current);
    setChosen(id);
    const frame = tile.querySelector("[data-frame]") ?? tile;
    timer.current = window.setTimeout(
      () => onSelect(id, frame.getBoundingClientRect()),
      reduced ? 160 : 420,
    );
  };

  return (
    <section className={styles.screen} aria-labelledby="temas-titulo">
      <div className={styles.wall}>
        <div className={`${styles.intro} stagger`}>
          <p className={`${styles.eyebrow} type-eyebrow`}>
            {" "}
            Escolha um tema para começar
          </p>
          <h1
            id="temas-titulo"
            ref={title}
            tabIndex={-1}
            data-focus-target
            className={styles.title}
          >
            Explore possibilidades para o futuro de Cubatão
          </h1>
        </div>

        <ul className={styles.list}>
          {THEMES.map((theme, index) => (
            <li key={theme.id} className={styles.cell}>
              <button
                type="button"
                className={styles.tile}
                data-state={
                  chosen === null
                    ? "idle"
                    : chosen === theme.id
                      ? "chosen"
                      : "other"
                }
                onClick={(event) => choose(theme.id, event.currentTarget)}
              >
                <span className={styles.frame} data-frame>
                  <Media
                    src={ACTIVE_IMAGES[theme.id].src}
                    alt=""
                    className={styles.image}
                  />
                </span>
                <span className={styles.label}>
                  <span className={`${styles.number} type-eyebrow`}>
                    Tema {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.name}>
                    {theme.name}
                    <Icon name="arrow" />
                  </span>
                  <span className={styles.summary}>{theme.summary}</span>
                  <span className={styles.bar} aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <FutureSteps />
    </section>
  );
}
