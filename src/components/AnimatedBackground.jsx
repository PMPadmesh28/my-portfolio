import { useEffect, useRef } from "react";

const PARTICLES = [
  { id: 1, x: "8%", y: "22%", size: 5, tone: "accent", duration: "18s", delay: "0s" },
  { id: 2, x: "18%", y: "74%", size: 4, tone: "ink", duration: "22s", delay: "-4s" },
  { id: 3, x: "28%", y: "38%", size: 6, tone: "ink", duration: "20s", delay: "-9s" },
  { id: 4, x: "37%", y: "84%", size: 5, tone: "accent", duration: "17s", delay: "-2s" },
  { id: 5, x: "48%", y: "16%", size: 4, tone: "ink", duration: "24s", delay: "-11s" },
  { id: 6, x: "56%", y: "62%", size: 6, tone: "accent", duration: "19s", delay: "-6s" },
  { id: 7, x: "66%", y: "28%", size: 5, tone: "ink", duration: "21s", delay: "-13s" },
  { id: 8, x: "75%", y: "78%", size: 7, tone: "accent", duration: "16s", delay: "-3s" },
  { id: 9, x: "84%", y: "44%", size: 4, tone: "ink", duration: "23s", delay: "-8s" },
  { id: 10, x: "91%", y: "18%", size: 6, tone: "accent", duration: "18s", delay: "-12s" },
  { id: 11, x: "14%", y: "52%", size: 5, tone: "accent", duration: "21s", delay: "-7s" },
  { id: 12, x: "88%", y: "68%", size: 5, tone: "ink", duration: "20s", delay: "-15s" },
];

export function AnimatedBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || prefersReduced) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    function updateParallax() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const el = containerRef.current;
      if (el) {
        el.style.setProperty("--mx", `${currentX.toFixed(2)}px`);
        el.style.setProperty("--my", `${currentY.toFixed(2)}px`);
      }

      if (
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(targetY - currentY) > 0.05
      ) {
        rafId = window.requestAnimationFrame(updateParallax);
      } else {
        rafId = null;
      }
    }

    function handleMouseMove(event) {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      targetX = nx * 28;
      targetY = ny * 24;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="ambient-bg" aria-hidden="true">
      {/* Subtle Architectural Dot Matrix */}
      <div className="ambient-grid" />

      {/* Layer 1: Smooth Moving Gradient Lights */}
      <div className="ambient-layer ambient-layer-slow">
        <div className="ambient-orb ambient-orb-accent" />
        <div className="ambient-orb ambient-orb-sand" />
        <div className="ambient-orb ambient-orb-warm" />
      </div>

      {/* Layer 2: Flowing Editorial SVG Curves & Connecting Lines */}
      <div className="ambient-layer ambient-layer-mid">
        <svg
          className="ambient-curves"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            className="ambient-curve ambient-curve-ink"
            d="M-80 220 C 260 110, 540 340, 880 210 C 1160 105, 1340 240, 1540 160"
          />
          <path
            className="ambient-curve ambient-curve-accent"
            d="M-100 620 C 240 490, 560 720, 920 560 C 1200 435, 1360 580, 1540 490"
          />
          <path
            className="ambient-curve ambient-curve-soft"
            d="M-60 430 C 310 530, 640 280, 990 410 C 1240 500, 1380 350, 1520 390"
          />
        </svg>
      </div>

      {/* Layer 3: Floating Abstract Shapes & Orbital Rings */}
      <div className="ambient-layer ambient-layer-fast">
        <div className="ambient-ring ambient-ring-one" />
        <div className="ambient-ring ambient-ring-two" />
        <div className="ambient-ring ambient-ring-dashed" />
        <div className="ambient-shape ambient-shape-pill" />
        <div className="ambient-shape ambient-shape-diamond" />
      </div>

      {/* Layer 4: Subtle Animated Particles */}
      <div className="ambient-particles">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`ambient-particle ambient-particle-${p.tone}`}
            style={{
              left: p.x,
              top: p.y,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
