import { INTEREST_AREAS } from "@/data/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { InterestIcon } from "@/components/Icons";

export function Interests() {
  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header reveal-up">
          <p className="eyebrow">
            <span className="eyebrow-index">02</span>
            <span>Interests</span>
          </p>
          <h1 className="page-title">
            Areas of <span className="page-title-accent">interest.</span>
          </h1>
          <p className="page-lead">
            Core domains I study and build with—focused on depth, systems
            thinking, and fundamentals.
          </p>
        </header>

        <div className="interests-grid">
          {INTEREST_AREAS.map((area, idx) => (
            <ScrollReveal key={area.id} delay={idx * 60}>
              <article className="interest-card" style={{ height: "100%" }}>
                <div>
                  <div className="interest-top">
                    <span className="interest-index">{area.index}</span>
                    <InterestIcon id={area.id} className="interest-icon" />
                  </div>
                  <p className="interest-category">{area.category}</p>
                  <h2 className="interest-title">{area.title}</h2>
                  <p className="interest-summary">{area.summary}</p>
                </div>

                <div className="interest-keywords">
                  {area.keywords.map((kw) => (
                    <span key={kw} className="interest-kw">
                      {kw}
                    </span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
