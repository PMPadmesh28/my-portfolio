import { CONTACT_CHANNELS, PROFILE } from "@/data/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ChannelIcon } from "@/components/Icons";

export function Contact() {
  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header reveal-up">
          <p className="eyebrow">
            <span className="eyebrow-index">04</span>
            <span>Contact</span>
          </p>
          <h1 className="page-title">
            Get in <span className="page-title-accent">touch.</span>
          </h1>
          <p className="page-lead">
            Open to connecting on Linux, Cloud Computing, Application
            Development, and Machine Learning.
          </p>
        </header>

        <div className="contact-grid">
          <ScrollReveal>
            <div className="contact-card" style={{ height: "100%" }}>
              <p className="contact-card-label">Profile</p>
              <h2 className="contact-name">{PROFILE.name}</h2>
              <p className="contact-sub">{PROFILE.degree}</p>
              <p className="contact-sub">{PROFILE.college}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="contact-card" style={{ height: "100%" }}>
              <p className="contact-card-label">Channels</p>
              <p className="about-body" style={{ marginTop: "0.65rem" }}>
                Reach out directly via email or connect with me on GitHub and
                LinkedIn.
              </p>

              <div className="contact-channels">
                {CONTACT_CHANNELS.map((channel) =>
                  channel.href ? (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={channel.id === "email" ? undefined : "_blank"}
                      rel={
                        channel.id === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="channel-item"
                    >
                      <div className="channel-head">
                        <ChannelIcon id={channel.id} />
                        <span>{channel.label}</span>
                      </div>
                      <span className="channel-value">{channel.value}</span>
                    </a>
                  ) : (
                    <div key={channel.id} className="channel-item">
                      <div className="channel-head">
                        <ChannelIcon id={channel.id} />
                        <span>{channel.label}</span>
                      </div>
                      <span className="channel-value">{channel.value}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
