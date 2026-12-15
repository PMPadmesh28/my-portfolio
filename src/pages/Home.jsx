import { useEffect, useRef, useState } from "react";
import { INTEREST_AREAS, PROFILE } from "@/data/portfolio";
import { Button } from "@/components/Button";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";

export function Home({ onNavigate }) {
  const heroRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || prefersReduced) return;

    function handleMouseMove(event) {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      setParallax({
        x: Math.round(relX * 14),
        y: Math.round(relY * 14),
      });
    }

    function handleMouseLeave() {
      setParallax({ x: 0, y: 0 });
    }

    const el = heroRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  function handleNavClick(event, path) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  }

  const nameLetters = PROFILE.name.split("");

  return (
    <section className="hero-page" ref={heroRef}>
      <div className="container">
        {/* Main Hero Composition */}
        <div className="hero-grid">
          <div>
            <p className="hero-kicker reveal-up delay-1">Hello, I am</p>

            {/* Layered Outlined + Revealed Name */}
            <div className="hero-name-stage">
              <span
                className="hero-name-outline"
                aria-hidden="true"
                style={{
                  transform: `translate3d(${parallax.x * -0.45}px, ${
                    parallax.y * -0.35
                  }px, 0)`,
                }}
              >
                {PROFILE.name.toUpperCase()}
              </span>

              <h1 className="hero-name-title" aria-label={PROFILE.name}>
                <span className="letter-reveal-word">
                  {nameLetters.map((char, idx) => (
                    <span
                      key={`${char}-${idx}`}
                      className="letter-reveal-char"
                      style={{ animationDelay: `${90 + idx * 45}ms` }}
                    >
                      {char}
                    </span>
                  ))}
                  <span className="hero-name-dot">.</span>
                </span>
              </h1>
            </div>

            <p className="hero-role-line reveal-up delay-2">
              Computer Science &amp; Engineering student focused on{" "}
              <span className="hero-role-highlight">Linux</span>, Cloud
              Computing, Application Development, and AI / Machine Learning.
            </p>

            <p className="hero-intro reveal-up delay-3">{PROFILE.introNote}</p>

            <div className="hero-tags reveal-up delay-4">
              {INTEREST_AREAS.map((area) => (
                <a
                  key={area.id}
                  href="/interests"
                  onClick={(e) => handleNavClick(e, "/interests")}
                  className="hero-tag"
                >
                  {area.title}
                </a>
              ))}
            </div>

            <div className="hero-actions reveal-up delay-5">
              <Button
                href="/projects"
                onClick={(e) => handleNavClick(e, "/projects")}
                variant="primary"
              >
                <span>View Projects</span>
                <ArrowRightIcon />
              </Button>
              <Button
                href="/about"
                onClick={(e) => handleNavClick(e, "/about")}
                variant="outline"
              >
                <span>About Me</span>
                <ArrowUpRightIcon />
              </Button>
              <Button
                href="/contact"
                onClick={(e) => handleNavClick(e, "/contact")}
                variant="outline"
              >
                <span>Contact Me</span>
                <ArrowUpRightIcon />
              </Button>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="hero-portrait-wrap reveal-up delay-3">
            <div
              className="hero-portrait-backdrop"
              aria-hidden="true"
              style={{
                transform: `translate3d(${parallax.x * -0.5}px, ${
                  parallax.y * -0.5
                }px, 0)`,
              }}
            />
            <div
              className="hero-portrait-card"
              style={{
                transform: `translate3d(${parallax.x * 0.4}px, ${
                  parallax.y * 0.4
                }px, 0)`,
              }}
            >
              <div className="hero-portrait-frame">
                {PROFILE.portraitSrc ? (
                  <img
                    src={PROFILE.portraitSrc}
                    alt={`${PROFILE.name} portrait`}
                    className="hero-portrait-img"
                  />
                ) : (
                  <div className="hero-portrait-placeholder">
                    <svg
                      viewBox="0 0 240 280"
                      className="hero-portrait-svg"
                      aria-hidden="true"
                    >
                      <circle
                        cx="120"
                        cy="98"
                        r="42"
                        fill="#D5CEC0"
                        stroke="#171412"
                        strokeOpacity="0.22"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M46 244 C46 184, 194 184, 194 244"
                        fill="#D5CEC0"
                        stroke="#171412"
                        strokeOpacity="0.22"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span className="hero-portrait-badge">
                      Portrait Placeholder
                    </span>
                  </div>
                )}
              </div>

              <div className="hero-portrait-caption">
                <div>
                  <p className="hero-portrait-name">{PROFILE.name}</p>
                  <p className="hero-portrait-sub">B.E. CSE</p>
                </div>
                <span className="hero-portrait-tag">Portfolio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
