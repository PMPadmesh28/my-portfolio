/**
 * Native History API client-side router.
 * Supports direct URLs, pushState navigation, popstate back/forward,
 * trailing-slash normalization, and 404 fallback.
 */

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  INTERESTS: "/interests",
  PROJECTS: "/projects",
  CONTACT: "/contact",
};

export const VALID_PATHS = new Set(Object.values(ROUTES));

export const PAGE_TITLES = {
  "/": "Padmesh — Computer Science & Engineering Portfolio",
  "/about": "About — Padmesh",
  "/interests": "Interests — Padmesh",
  "/projects": "Projects — Padmesh",
  "/contact": "Contact — Padmesh",
};

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const cleaned = pathname.replace(/\/+$/, "");
  return cleaned === "" ? "/" : cleaned;
}

export function getCurrentPath() {
  return normalizePath(window.location.pathname);
}

export function isKnownRoute(pathname) {
  return VALID_PATHS.has(normalizePath(pathname));
}

export function getPageTitle(pathname) {
  const normalized = normalizePath(pathname);
  return PAGE_TITLES[normalized] || "Page Not Found — Padmesh";
}
