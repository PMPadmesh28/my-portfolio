import { useEffect, useState } from "react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { ArrowUpRightIcon } from "@/components/Icons";

export function Navbar({ currentPath, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  function handleLinkClick(event, path) {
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
    setMobileOpen(false);
    onNavigate(path);
  }

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, "/")}
            className="nav-logo"
            aria-label={`${PROFILE.name} Portfolio — Home`}
          >
            <span className="nav-logo-text">
              {PROFILE.name} <span className="nav-logo-sub">Portfolio</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="nav-desktop" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className={`nav-toggle${mobileOpen ? " is-open" : ""}`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <span className="hamburger-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`mobile-menu${mobileOpen ? " is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile Navigation" className="mobile-nav-list">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`mobile-nav-link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                tabIndex={mobileOpen ? 0 : -1}
              >
                <span className="mobile-nav-link-left">
                  <span className="mobile-nav-index">{item.index}</span>
                  <span className="mobile-nav-label">{item.label}</span>
                </span>
                <ArrowUpRightIcon />
              </a>
            );
          })}
        </nav>

        <div className="mobile-menu-footer">
          <p className="mobile-menu-degree">{PROFILE.degree}</p>
          <p className="mobile-menu-college">{PROFILE.college}</p>
        </div>
      </div>
    </>
  );
}
