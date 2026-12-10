import { useEffect, useRef } from "react";
import { themeById } from "../data/themes";

import { EditorialPanel } from "./EditorialPanel";
import { FutureSteps } from "./FutureSteps";
import { ModeSwitch } from "./ModeSwitch";
import { SceneStage } from "./SceneStage";
import { ThemeTabs } from "./ThemeTabs";
import styles from "./Explorer.module.css";

export function Explorer({ state, onChange, origin }) {
  const theme = themeById(state.themeId);
  const title = useRef(null);

  useEffect(() => title.current?.focus({ preventScroll: true }), []);

  const selectPin = (pinId) =>
    onChange({ ...state, mode: "possibilidades", pinId });

  return (
    <section className={styles.explorer} aria-labelledby="explorar-titulo">
      <h1
        id="explorar-titulo"
        ref={title}
        tabIndex={-1}
        data-focus-target
        className="sr-only"
      >
        {theme.name}: Cubatão hoje e possibilidades
      </h1>
      <div className={styles.visual}>
        <SceneStage
          theme={theme}
          mode={state.mode}
          selectedPin={state.pinId}
          onSelectPin={selectPin}
          origin={origin}
        />
        <div className={styles.switch}>
          <ModeSwitch
            mode={state.mode}
            onChange={(mode) => onChange({ ...state, mode, pinId: null })}
          />
        </div>
      </div>
      <aside className={styles.side}>
        <ThemeTabs
          active={state.themeId}
          onChange={(themeId) =>
            themeId !== state.themeId &&
            onChange({ themeId, mode: "hoje", pinId: null })
          }
        />
        <EditorialPanel
          theme={theme}
          mode={state.mode}
          selectedPin={state.pinId}
          onSelectPin={selectPin}
        />
        <FutureSteps />
      </aside>
    </section>
  );
}
