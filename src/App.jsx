import { useCallback, useEffect, useState } from "react";
import { AttractScreen } from "./components/AttractScreen";
import { Header } from "./components/Header";
import { ThemeSelect } from "./components/ThemeSelect";
import { Transition } from "./components/Transition";
import { readConfig } from "./data/config";
import { ACTIVE_IMAGES } from "./data/media-sources";

import { decodeImage } from "./hooks/useImageDecode";
import styles from "./App.module.css";

export default function App({ config = readConfig(window.location.search) }) {
  const [screen, setScreen] = useState({ name: "attract" });
  const [appearance, setAppearance] = useState(config.defaultAppearance);

  useEffect(() => {
    document.documentElement.dataset.theme = appearance;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", appearance === "papel" ? "#F5F0E6" : "#15191A");
  }, [appearance]);

  useEffect(() => {
    Object.values(ACTIVE_IMAGES).forEach((image) =>
      decodeImage(image.src).catch(() => {}),
    );
  }, []);

  const reset = useCallback(() => {
    setScreen({ name: "attract" });
    setAppearance(config.defaultAppearance);
  }, [config.defaultAppearance]);

  return (
    <Transition
      id={screen.name === "attract" ? "attract" : "app"}
      className={styles.root}
    >
      {screen.name === "attract" ? (
        <AttractScreen onStart={() => setScreen({ name: "themes" })} />
      ) : (
        <div className={styles.shell}>
          <Header
            appearance={appearance}
            onToggleAppearance={() =>
              setAppearance((a) => (a === "galeria" ? "papel" : "galeria"))
            }
            onHome={reset}
          />
          <main className={styles.main}>
            <Transition
              id={screen.name}
              variant="handoff"
              className={styles.fill}
            >
              {screen.name === "themes" ? (
                <ThemeSelect
                  onSelect={(themeId, origin) =>
                    setScreen({ name: "explore", themeId, origin })
                  }
                />
              ) : (
                <p style={{ padding: 48 }}>
                  Tema escolhido: {screen.themeId} (a exploração vem na próxima
                  etapa)
                </p>
              )}
            </Transition>
          </main>
        </div>
      )}
    </Transition>
  );
}
