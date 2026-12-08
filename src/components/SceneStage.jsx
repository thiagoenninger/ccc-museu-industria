import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ACTIVE_IMAGES } from "../data/media-sources";

import { decodeImage } from "../hooks/useImageDecode";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Icon } from "./Icon";
import styles from "./SceneStage.module.css";

const ratioOf = (id) => ({
  "--ratio": ACTIVE_IMAGES[id].width / ACTIVE_IMAGES[id].height,
});

export function SceneStage({ theme, mode, selectedPin, onSelectPin, origin }) {
  const [layers, setLayers] = useState({ current: null, previous: null });
  const online = useOnlineStatus();
  const reduced = useReducedMotion();
  const stage = useRef(null);
  const travel = useRef(origin);

  useLayoutEffect(() => {
    const element = stage.current;
    const from = travel.current;
    if (
      !element ||
      !from ||
      !from.width ||
      reduced ||
      typeof element.animate !== "function"
    )
      return;
    const to = element.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const scale = Math.min(
      1,
      Math.max(from.width / to.width, from.height / to.height),
    );
    const animation = element.animate(
      [
        {
          transform: `translate(${dx}px, ${dy}px) scale(${scale})`,
          opacity: 0.85,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 560, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" },
    );
    return () => animation.cancel();
  }, [reduced]);

  useEffect(() => {
    let live = true;
    const show = (failed) =>
      live &&
      setLayers((state) => ({
        current: { id: theme.id, failed },
        previous:
          state.current &&
          state.current.id !== theme.id &&
          !state.current.failed
            ? state.current.id
            : state.previous,
      }));
    decodeImage(ACTIVE_IMAGES[theme.id].src).then(
      () => show(false),
      () => show(true),
    );
    return () => {
      live = false;
    };
  }, [theme.id]);

  const image = ACTIVE_IMAGES[theme.id];
  const ready = layers.current?.id === theme.id;
  const future = mode === "possibilidades";
  const focus =
    future && ready ? theme.pins.find((p) => p.id === selectedPin) : undefined;

  const camera = focus
    ? {
        transform: `translate3d(${(50 - focus.x) * 0.06}%, ${(50 - focus.y) * 0.06}%, 0) scale(1.06)`,
      }
    : {};

  return (
    <figure
      ref={stage}
      className={styles.stage}
      style={ratioOf(theme.id)}
      data-mode={mode}
      aria-busy={!ready}
    >
      <div className={styles.view}>
        <div className={styles.camera} style={reduced ? undefined : camera}>
          {layers.previous && layers.previous !== layers.current?.id && (
            <div
              key={layers.previous}
              className={styles.frame}
              style={ratioOf(layers.previous)}
            >
              <img
                className={styles.photo}
                src={ACTIVE_IMAGES[layers.previous].src}
                alt=""
              />
            </div>
          )}
          {layers.current && !layers.current.failed && (
            <div
              key={layers.current.id}
              className={`${styles.frame} ${styles.entering}`}
              style={ratioOf(layers.current.id)}
              data-arrived={
                (origin && !reduced && !layers.previous) || undefined
              }
            >
              <img
                className={styles.photo}
                src={ACTIVE_IMAGES[layers.current.id].src}
                alt={ACTIVE_IMAGES[layers.current.id].alt}
              />
            </div>
          )}

          <div className={styles.sweep} aria-hidden="true">
            <div className={styles.veil} />
          </div>

          <div className={styles.shade} aria-hidden="true" />

          {ready && (
            <div className={styles.frame} style={ratioOf(theme.id)}>
              <ul
                className={styles.pins}
                aria-label="Pontos de possibilidade na imagem"
                aria-hidden={!future || undefined}
                inert={!future}
              >
                {theme.pins.map((pin, index) => {
                  const selected = pin.id === selectedPin && future;
                  return (
                    <li
                      key={pin.id}
                      className={styles.slot}
                      data-side={pin.x > 55 ? "left" : "right"}
                      data-selected={selected || undefined}
                      data-muted={(Boolean(focus) && !selected) || undefined}
                      style={{
                        left: `${pin.x}%`,
                        top: `${pin.y}%`,
                        "--order": index,
                      }}
                    >
                      <button
                        type="button"
                        className={styles.pin}
                        aria-pressed={selected}
                        aria-label={`Ponto ${index + 1}: ${pin.title}`}
                        onClick={() => onSelectPin(pin.id)}
                      >
                        <span className={styles.halo} aria-hidden="true" />
                        <span className={styles.disc} aria-hidden="true">
                          {index + 1}
                        </span>
                      </button>
                      <span className={styles.flag} aria-hidden="true">
                        <Icon name="check" size={18} />
                        {pin.title}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {ready && layers.current?.failed && (
          <div className={styles.fallback} role="img" aria-label={image.alt}>
            <span className="type-eyebrow">
              {online ? "Imagem indisponível" : "Indisponível offline"}
            </span>
            <span>{image.alt}</span>
          </div>
        )}
      </div>

      <figcaption className={styles.caption}>
        <span key={mode} className={`${styles.state} type-eyebrow`}>
          {future ? "Possibilidades · ilustrativo" : "Cubatão hoje"}
        </span>
        <span className={`${styles.credit} type-meta`}>{image.credit}</span>
      </figcaption>
    </figure>
  );
}
