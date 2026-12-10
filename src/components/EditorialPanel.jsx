import { useEffect, useRef } from "react";

import { Icon } from "./Icon";
import { Transition } from "./Transition";
import styles from "./EditorialPanel.module.css";

export function EditorialPanel({ theme, mode, selectedPin, onSelectPin }) {
  const scroller = useRef(null);
  const pinIndex = theme.pins.findIndex((p) => p.id === selectedPin);
  const pin =
    mode === "possibilidades" && pinIndex >= 0 ? theme.pins[pinIndex] : null;
  const next = theme.pins[(pinIndex + 1) % theme.pins.length];
  const view = pin ? `${theme.id}-${pin.id}` : `${theme.id}-${mode}`;

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [view]);

  return (
    <div
      id="painel-tema"
      role="tabpanel"
      aria-labelledby={`aba-${theme.id}`}
      className={styles.panel}
    >
      <div className={styles.scroll} ref={scroller} aria-live="polite">
        <Transition id={view} variant="reading">
          <article className={`${styles.article} stagger`}>
            {mode === "hoje" && (
              <>
                <p className={`${styles.eyebrow} type-eyebrow`}>
                  Hoje · demonstração
                </p>
                <h2 className={styles.hero}>{theme.name}</h2>
                <p className="type-reading-lg">
                  Esta é a cena de partida: Cubatão hoje.
                </p>
                <p className={`${styles.note} type-body-touch`}>
                  Legenda histórica, data e autoria da fotografia: a definir
                  pela curadoria.
                </p>
              </>
            )}

            {mode === "possibilidades" && !pin && (
              <>
                <p className={`${styles.eyebrow} type-eyebrow`}>
                  Possibilidades · demonstração
                </p>
                <h2 className={styles.title}>{theme.name}: o que pode ser</h2>
                <p className="type-reading-lg">{theme.intro}</p>
                <ol className={styles.list}>
                  {theme.pins.map((item, index) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.item}
                        onClick={() => onSelectPin(item.id)}
                      >
                        <span className={styles.itemNumber} aria-hidden="true">
                          {index + 1}
                        </span>
                        <span>{item.title}</span>
                        <Icon name="arrow" />
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {pin && (
              <>
                <p className={`${styles.eyebrow} type-eyebrow`}>
                  Ponto {pinIndex + 1} de {theme.pins.length} · demonstração
                </p>
                <h2 className={styles.title}>{pin.title}</h2>
                <p className="type-reading-lg">{pin.description}</p>
                <dl className={styles.facts}>
                  <dt className="type-eyebrow">Quem pode fazer acontecer</dt>
                  <dd className="type-body-touch">{pin.actors}</dd>
                  <dt className="type-eyebrow">Fontes e estudos</dt>
                  <dd className={`${styles.note} type-body-touch`}>
                    A definir pela curadoria.
                  </dd>
                </dl>
                <div className={styles.nav}>
                  <button
                    type="button"
                    className={styles.next}
                    onClick={() => onSelectPin(next.id)}
                  >
                    <span className={styles.nextText}>
                      <span className="type-eyebrow">Próxima ideia</span>
                      <span className={styles.nextTitle}>{next.title}</span>
                    </span>
                    <Icon name="arrow" size={28} />
                  </button>
                  <button
                    type="button"
                    className={styles.all}
                    onClick={() => onSelectPin(null)}
                  >
                    <Icon name="back" size={20} /> Todas as ideias
                  </button>
                </div>
              </>
            )}
          </article>
        </Transition>
      </div>
      <p className={styles.guide}>
        {mode === "hoje"
          ? "Toque em “Possibilidades”, sobre a imagem, para comparar."
          : "Toque em um número na imagem ou em um item da lista."}
      </p>
    </div>
  );
}
