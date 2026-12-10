import { FUTURE_STEPS } from "../data/themes";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { Icon } from "./Icon";
import styles from "./FutureSteps.module.css";

export function FutureSteps() {
  const online = useOnlineStatus();

  return (
    <footer className={styles.bar}>
      <p className={`${styles.title} type-eyebrow`} id="etapas">
        Próximas etapas · em breve
      </p>
      <ul className={styles.list} aria-labelledby="etapas">
        {FUTURE_STEPS.map((step) => (
          <li key={step} className={styles.step}>
            <Icon name="lock" size={14} />
            {step}
          </li>
        ))}
      </ul>
      <p className={`${styles.status} type-meta`} role="status">
        {online ? "" : "Sem conexão · conteúdo local"}
      </p>
    </footer>
  );
}
