import { useCallback, useEffect, useState } from "react";
import { AttractScreen } from "./components/AttractScreen";
import { Explorer } from "./components/Explorer";
import { Header } from "./components/Header";
import { InactivityDialog } from "./components/InactivityDialog";
import { ThemeSelect } from "./components/ThemeSelect";
import { Transition } from "./components/Transition";
import { readConfig } from "./data/config";
import { ACTIVE_IMAGES } from "./data/media-sources";

import { decodeImage } from "./hooks/useImageDecode";
import { useInactivity } from "./hooks/useInactivity";
import { aplicarAtualizacaoPendente } from "./offline";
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

  useEffect(() => {
    if (screen.name === "attract") aplicarAtualizacaoPendente();
  }, [screen.name]);

  const reset = useCallback(() => {
    setScreen({ name: "attract" });
    setAppearance(config.defaultAppearance);
  }, [config.defaultAppearance]);

  const { remaining, dismiss } = useInactivity({
    enabled: screen.name !== "attract",
    idleSeconds: config.idleSeconds,
    warningSeconds: config.warningSeconds,
    onTimeout: reset,
  });

  return (
    <>
      <Transition
        id={screen.name === "attract" ? "attract" : "app"}
        className={styles.root}
      >
        {screen.name === "attract" ? (
          <AttractScreen onStart={() => setScreen({ name: "themes" })} />
        ) : (
          <div className={styles.shell} inert={remaining !== null}>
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
                      setScreen({
                        name: "explore",
                        themeId,
                        mode: "hoje",
                        pinId: null,
                        origin,
                      })
                    }
                  />
                ) : (
                  <Explorer
                    state={screen}
                    origin={screen.origin}
                    onChange={(state) =>
                      setScreen({
                        name: "explore",
                        themeId: state.themeId,
                        mode: state.mode,
                        pinId: state.pinId,
                      })
                    }
                  />
                )}
              </Transition>
            </main>
          </div>
        )}
      </Transition>
      {remaining !== null && (
        <InactivityDialog seconds={remaining} onContinue={dismiss} />
      )}
    </>
  );
}
