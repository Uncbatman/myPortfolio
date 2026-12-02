import ThemeToggle from "./ThemeToggle";
import TypewriterText from "./TypewriterText";

const emailSubject = encodeURIComponent("Let's build something together");

export default function EditorialHero() {
  return (
    <header className="portfolio-hero" id="top">
      <div className="hero-inner">
        <nav className="site-nav" aria-label="Primary navigation">
          <a className="nav-brand" href="#top" aria-label="Adam Mbori, also known as Uncbatman">
            <span>AM<span className="brand-dot">.</span></span>
            <span className="nav-brand-caption">UNC BATMAN</span>
          </a>
          <div className="nav-links">
            <a href="#about">ABOUT</a>
            <a href="#data-analyst">DATA</a>
            <a href="#services">WHAT I DO</a>
            <a href="#work">WORK</a>
            <a href="#contact">CONTACT</a>
          </div>
          <ThemeToggle />
        </nav>

        <div className="hero-content">
          <h1 className="hero-name">
            <TypewriterText text="Adam Mbori" className="hero-name-type" speed={74} delay={180} />
          </h1>
          <div className="hero-credentials">
            <div className="hero-credential">
              <a
                className="hero-credential-badge"
                href="https://academy.claude.com/verify/a15f6452dea82e3de919a28eef258303"
                target="_blank"
                rel="noreferrer"
                aria-label="Verify Adam Mbori's Claude Academy AI Fluency badge"
              >
                <span className="hero-credential-mark" aria-hidden="true">✳</span>
                <span className="hero-credential-copy">
                  <strong>AI FLUENCY</strong>
                  <small>CLAUDE ACADEMY</small>
                </span>
              </a>
              <a
                className="hero-credential-document"
                href="/claude-academy-ai-fluency-certificate.pdf"
                target="_blank"
                rel="noreferrer"
              >
                VIEW BADGE <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-credential">
              <a
                className="hero-credential-badge"
                href="https://academy.claude.com/verify/bc6324fd98d07c38a265b7816d13aa74"
                target="_blank"
                rel="noreferrer"
                aria-label="Verify Adam Mbori's Claude Code 101 badge"
              >
                <span className="hero-credential-mark" aria-hidden="true">&lt;/&gt;</span>
                <span className="hero-credential-copy">
                  <strong>CLAUDE CODE 101</strong>
                  <small>CLAUDE ACADEMY</small>
                </span>
              </a>
              <a
                className="hero-credential-document"
                href="/claude-academy-claude-code-101-certificate.pdf"
                target="_blank"
                rel="noreferrer"
                aria-label="View Adam Mbori's Claude Code 101 badge PDF"
              >
                VIEW BADGE <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-credential">
              <a
                className="hero-credential-badge"
                href="https://academy.claude.com/verify/da98b6dc5a518954e0702e2c8b21777b3"
                target="_blank"
                rel="noreferrer"
                aria-label="Verify Adam Mbori's Introduction to Model Context Protocol badge"
              >
                <span className="hero-credential-mark" aria-hidden="true">MCP</span>
                <span className="hero-credential-copy">
                  <strong>MODEL CONTEXT PROTOCOL</strong>
                  <small>CLAUDE ACADEMY</small>
                </span>
              </a>
              <a
                className="hero-credential-document"
                href="/claude-academy-introduction-to-model-context-protocol-badge.pdf"
                target="_blank"
                rel="noreferrer"
                aria-label="View Adam Mbori's Introduction to Model Context Protocol badge PDF"
              >
                VIEW BADGE <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <p className="hero-role">
            <TypewriterText
              text="Unc batman - A creative obsessed with AI."
              className="hero-role-type"
              speed={28}
              delay={900}
              cursorStopAfter={3000}
            />
          </p>
          <p className="hero-intro paragraph-panel">
            I design websites that work. More than that, I just love creating tools that help me work better, possibly you too. Reach out, let&apos;s see how we can help each other.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="https://wa.me/254792120237">
              START A PROJECT <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-quiet" href="#work">
              EXPLORE SELECTED WORK <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-bottomline">
          <span>WEBSITES / AI INTEGRATIONS / AUTOMATION</span>
          <span>CURIOUS BY DEFAULT <span className="hero-spark" aria-hidden="true">✳</span></span>
        </div>
        <a
          className="hero-contact-mail"
          href={`mailto:adamfounder23@gmail.com?subject=${emailSubject}`}
          aria-label="Email Adam Mbori about a project"
        >
          LET&apos;S MAKE IT REAL <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
