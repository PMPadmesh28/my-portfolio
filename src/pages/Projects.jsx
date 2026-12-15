import { useState } from "react";
import { PROJECTS } from "@/data/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/Button";
import { ArrowUpRightIcon } from "@/components/Icons";

export function Projects() {
  const [expandedId, setExpandedId] = useState(null);

  function toggleWorkflow(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header reveal-up">
          <p className="eyebrow">
            <span className="eyebrow-index">03</span>
            <span>Projects</span>
          </p>
          <h1 className="page-title">
            Featured <span className="page-title-accent">project.</span>
          </h1>
          <p className="page-lead">
            Multimodal machine learning and verification prototype built for a
            college thinkathon.
          </p>
        </header>

        <div className="projects-list">
          {PROJECTS.map((project) => {
            const isOpen = expandedId === project.id;
            return (
              <ScrollReveal key={project.id}>
                <article className="project-showcase">
                  {/* Left Dark Editorial Column */}
                  <div className="project-aside">
                    <div className="project-aside-top">
                      <span className="project-code">
                        PROJECT {project.index}
                      </span>
                      <span className="project-status">{project.status}</span>
                    </div>

                    <div className="project-aside-mid">
                      <div className="project-badge-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </div>
                      <p className="project-aside-quote">
                        {project.asideSummary}
                      </p>
                      <p className="project-modalities">
                        Text &middot; Image &middot; Video
                      </p>
                    </div>

                    <div>
                      <p className="project-stack-label">Technologies Used</p>
                      <div className="project-stack">
                        {project.stack.map((tech) => (
                          <span key={tech} className="project-stack-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Details, Key Features & Disclaimer */}
                  <div className="project-body">
                    <div>
                      <p className="project-subtitle">{project.subtitle}</p>
                      <h2 className="project-title">{project.title}</h2>
                      <p className="project-desc">{project.description}</p>

                      {project.features && (
                        <div className="project-features-section">
                          <p className="project-section-label">Key Features</p>
                          <div className="project-features-grid">
                            {project.features.map((feat) => (
                              <div
                                key={feat.index}
                                className="project-feature-card"
                              >
                                <div className="project-feature-head">
                                  <span className="project-feature-num">
                                    {feat.index}
                                  </span>
                                  <h3 className="project-feature-title">
                                    {feat.title}
                                  </h3>
                                </div>
                                <ul className="project-feature-points">
                                  {feat.points.map((pt) => (
                                    <li key={pt}>{pt}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {project.disclaimer && (
                        <aside
                          className="project-disclaimer"
                          aria-label="Technical Disclaimer"
                        >
                          <p className="project-disclaimer-title">
                            Technical Disclaimer
                          </p>
                          <p className="project-disclaimer-text">
                            {project.disclaimer}
                          </p>
                        </aside>
                      )}
                    </div>

                    <div>
                      <div className="project-footer-actions">
                        {project.workflowSteps && (
                          <Button
                            type="button"
                            variant={isOpen ? "accent" : "outline"}
                            onClick={() => toggleWorkflow(project.id)}
                            aria-expanded={isOpen}
                          >
                            <span>
                              {isOpen
                                ? "Hide Pipeline Breakdown"
                                : "Inspect Pipeline Breakdown"}
                            </span>
                          </Button>
                        )}

                        {project.githubUrl && (
                          <Button
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            variant="primary"
                          >
                            <span>View on GitHub</span>
                            <ArrowUpRightIcon />
                          </Button>
                        )}
                      </div>

                      {isOpen && project.workflowSteps && (
                        <div className="project-workflow">
                          {project.workflowSteps.map((w) => (
                            <div key={w.step} className="workflow-step">
                              <span className="workflow-step-num">
                                {w.step}
                              </span>
                              <p className="workflow-step-title">{w.label}</p>
                              <p className="workflow-step-detail">{w.detail}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
