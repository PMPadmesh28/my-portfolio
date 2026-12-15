export function PageTransition({ routeKey, phase, children }) {
  const phaseClass =
    phase === "exiting" ? "is-exiting" : "is-entering";

  return (
    <div key={routeKey} className={`page-transition ${phaseClass}`}>
      {children}
    </div>
  );
}
