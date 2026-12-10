import { useCallback, useEffect, useRef, useState } from "react";

const ACTIVITY = [
  "pointerdown",
  "pointermove",
  "keydown",
  "wheel",
  "touchstart",
  "scroll",
];

export function useInactivity({
  enabled,
  paused = false,
  idleSeconds,
  warningSeconds,
  onTimeout,
}) {
  const [remaining, setRemaining] = useState(null);
  const [cycle, setCycle] = useState(0);
  const timeoutRef = useRef(onTimeout);

  useEffect(() => {
    timeoutRef.current = onTimeout;
  }, [onTimeout]);

  const dismiss = useCallback(() => setCycle((n) => n + 1), []);

  useEffect(() => {
    if (!enabled || paused) return () => setRemaining(null);
    let lastActivity = Date.now();
    let warningStart = null;

    const touch = () => {
      if (warningStart === null) lastActivity = Date.now();
    };
    ACTIVITY.forEach((name) =>
      window.addEventListener(name, touch, { capture: true, passive: true }),
    );

    const timer = window.setInterval(() => {
      const now = Date.now();
      if (warningStart === null) {
        if (now - lastActivity < idleSeconds * 1000) return;
        warningStart = now;
      }
      const left = Math.ceil(warningSeconds - (now - warningStart) / 1000);
      if (left > 0) {
        setRemaining(left);
        return;
      }
      window.clearInterval(timer);
      setRemaining(null);
      timeoutRef.current();
    }, 250);

    return () => {
      setRemaining(null);
      window.clearInterval(timer);
      ACTIVITY.forEach((name) =>
        window.removeEventListener(name, touch, { capture: true }),
      );
    };
  }, [enabled, paused, idleSeconds, warningSeconds, cycle]);

  return { remaining, dismiss };
}
