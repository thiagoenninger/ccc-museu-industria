import { useEffect, useRef } from "react";
import { ACTIVE_IMAGES } from "../data/media-sources";
import { Icon } from "./Icon";
import { Media } from "./Media";
import styles from "./AttractScreen.module.css";

export function AttractScreen({ onStart }) {
  const button = useRef(null);
  useEffect(() => button.current?.focus({ preventScroll: true }), []);
  const image = ACTIVE_IMAGES["meio-ambiente"];

  return (
    <button
      ref={button}
      type="button"
      className={styles.attract}
      onClick={onStart}
      aria-label="Toque para começar"
      aria-describedby="chamada"
    >
      <Media src={image.src} alt="" className={styles.background} />
      <span className={styles.shade} aria-hidden="true" />
      <span className={styles.content} id="chamada">
        <span className={`${styles.eyebrow} type-eyebrow`}>
          Museu da Indústria · Cubatão
        </span>
        <span className={`${styles.headline} type-display`}>
          E se Cubatão fosse
          <br />
          ainda <em>mais</em>?
        </span>
        <span className="type-reading-lg">
          Descubra possibilidades para o futuro da cidade.
        </span>
        <span className={styles.cta} aria-hidden="true">
          Toque para começar <Icon name="arrow" size={28} />
        </span>
      </span>
      <span className={`${styles.credit} type-meta`}>
        Conteúdo de demonstração · {image.credit}
      </span>
    </button>
  );
}
