import { useEffect, useState } from "react";
import styles from "./Transition.module.css";

const EXIT_MS = { screen: 160, handoff: 160, reading: 160 };

export function Transition({
  id,
  children,
  variant = "screen",
  className = "",
}) {
  const [state, setState] = useState({
    current: { id, node: children },
    previous: null,
  });

  if (state.current.id !== id)
    setState({ current: { id, node: children }, previous: state.current });
  else if (state.current.node !== children)
    setState({ ...state, current: { id, node: children } });

  useEffect(() => {
    if (!state.previous) return;
    const timer = window.setTimeout(
      () => setState((s) => ({ ...s, previous: null })),
      EXIT_MS[variant],
    );
    return () => window.clearTimeout(timer);
  }, [state.previous, variant]);

  const layers = [
    state.previous && state.previous.id !== id ? state.previous : null,
    { id, node: children },
  ];

  return (
    <div className={`${styles.stack} ${styles[variant]} ${className}`}>
      {layers.map((layer) =>
        layer ? (
          <div
            key={layer.id}
            className={styles.layer}
            data-state={layer.id === id ? "in" : "out"}
            aria-hidden={layer.id !== id || undefined}
            inert={layer.id !== id}
          >
            {layer.node}
          </div>
        ) : null,
      )}
    </div>
  );
}
