import { PROFILE } from "@/data/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/Button";
import { ArrowRightIcon } from "@/components/Icons";

export function About({ onNavigate }) {
  function handleNav(event, path) {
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

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header reveal-up">
          <p className="eyebrow">
            <span className="eyebrow-index">01</span>
            <span>About</span>
          </p>
          <h1 className="page-title">
            Background &amp;{" "}
            <span className="page-title-accent">focus.</span>
          </h1>
          <p className="page-lead">
            Building a strong foundation in computer science, systems, and
            applied software development.
          </p>
        </header>

        <ScrollReveal className="about-prose">
          <p className="about-lead">
            I am <span>{PROFILE.name}</span>, an undergraduate student
            pursuing <strong>{PROFILE.degree}</strong> at {PROFILE.college}.
          </p>

          <p className="about-body">
            My technical interests span from working in{" "}
            <strong>Linux</strong> environments and understanding{" "}
            <strong>Cloud Computing</strong> to building structured software
            through <strong>Application Development</strong> and exploring{" "}
            <strong>Artificial Intelligence</strong> and{" "}
            <strong>Machine Learning</strong>.
          </p>

          <p className="about-body">
            I am focused on understanding how software systems work from the
            operating system layer up to intelligent web applications—bridging
            low-level systems fluency with practical, user-facing software.
          </p>

          <p className="about-body">
            Before college, I completed my higher secondary schooling at{" "}
            <strong>{PROFILE.school}</strong>.
          </p>

          <div className="hero-actions" style={{ marginTop: "0.75rem" }}>
            <Button
              href="/projects"
              onClick={(e) => handleNav(e, "/projects")}
              variant="primary"
            >
              <span>Explore Projects</span>
              <ArrowRightIcon />
            </Button>
            <Button
              href="/interests"
              onClick={(e) => handleNav(e, "/interests")}
              variant="outline"
            >
              <span>View Interests</span>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
