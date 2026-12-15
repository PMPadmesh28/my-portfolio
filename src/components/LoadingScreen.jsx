import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function LoadingScreen({ onComplete }) {
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(prefersReducedMotion);

  useEffect(() => {
    if (hidden) {
      if (onComplete) onComplete();
      return;
    }

    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
    }, 950);

    const doneTimer = window.setTimeout(() => {
      setHidden(true);
      if (onComplete) onComplete();
    }, 1400);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [hidden, onComplete]);

  if (hidden) return null;

  return (
    <div
      className={`loading-screen${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="loading-inner">
        <div className="loading-name">
          <span className="loading-name-text">{PROFILE.name}.</span>
        </div>
        <div className="loading-bar" aria-hidden="true">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
}
