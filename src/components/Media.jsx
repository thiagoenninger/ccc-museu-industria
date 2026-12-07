import { useImageDecode } from "../hooks/useImageDecode";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import styles from "./Media.module.css";

export function Media({ src, alt, className = "" }) {
  const status = useImageDecode(src);
  const online = useOnlineStatus();

  if (status === "error") {
    return (
      <div
        className={`${styles.fallback} ${className}`}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
      >
        <span className="type-eyebrow">
          {online ? "Imagem indisponível" : "Indisponível offline"}
        </span>
        {alt && <span className={styles.description}>{alt}</span>}
      </div>
    );
  }

  return (
    <div className={`${styles.frame} ${className}`}>
      {status === "ready" && (
        <img className={styles.image} src={src} alt={alt} draggable={false} />
      )}
    </div>
  );
}
