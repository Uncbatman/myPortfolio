import EditorialHero from "./EditorialHero";
import BuildLab from "./BuildLab";
import WebsiteDemo from "./WebsiteDemo";

export default function Home() {
  return (
    <main className="portfolio-page">
      <EditorialHero />
      <div className="below-hero-cta section-shell">
        <a className="button button-quiet below-hero-button" href="#contact">
          LET&apos;S TALK <span aria-hidden="true">↗</span>
        </a>
      </div>

      <section className="about-section page-section" id="about" aria-labelledby="about-title">
        <div className="section-shell about-layout">
          <div className="section-index">
            <span>01</span>
            <span>ABOUT ADAM</span>
          </div>
          <div className="about-copy">
            <p className="section-eyebrow">A CREATIVE MIND, ALWAYS BUILDING</p>
            <h2 className="editorial-heading" id="about-title">
              Curiosity is how I get there.
            </h2>
            <p className="about-summary paragraph-panel">
              I&apos;m Adam Mbori—Uncbatman online. This portfolio brings together the websites, AI tools, and automations I build to help businesses serve customers and work more smoothly. I keep learning, reading, and recharging outdoors.
            </p>
          </div>
          <aside className="about-aside" aria-label="A few things that keep me curious">
            <p className="aside-label">CURRENT OPERATING SYSTEM</p>
            <ul className="interest-list">
              <li><span>01</span> Keep learning</li>
              <li><span>02</span> Read widely</li>
              <li><span>03</span> Get outdoors</li>
              <li><span>04</span> Move / train</li>
            </ul>
            <div className="about-business">
              <span>ALSO BUILDING</span>
              <a href="https://growth-solutions-indol.vercel.app/" target="_blank" rel="noreferrer">
                Growth Solutions <span aria-hidden="true">↗</span>
              </a>
              <p className="paragraph-panel">My business has its own home on the web; this space is about me and the things I love building.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="data-analyst-section page-section" id="data-analyst" aria-labelledby="data-analyst-title">
        <div className="section-shell">
          <div className="data-analyst-heading">
            <div className="section-index">
              <span>02</span>
              <span>DATA ANALYSIS</span>
            </div>
            <div>
              <p className="section-eyebrow">DATA ANALYST / AI-ASSISTED DATA</p>
              <h2 className="editorial-heading" id="data-analyst-title">I&apos;m a data analyst.</h2>
              <p className="data-analyst-summary paragraph-panel">
                I&apos;m an entry-level data analyst with a background in data annotation, translation, and quality-focused remote work. I use Excel, Google Sheets, SQL, and Python to clean, organize, and interpret data—with careful human review of AI-assisted insights.
              </p>
            </div>
          </div>

          <div className="data-analyst-content">
            <div className="data-analyst-details">
              <p className="aside-label">TOOLS &amp; FOCUS</p>
              <ul className="data-analyst-skills">
                <li>Microsoft Excel</li>
                <li>Google Sheets</li>
                <li>SQL</li>
                <li>Python</li>
                <li>Data cleaning &amp; validation</li>
                <li>Reporting &amp; visualization</li>
                <li>AI-assisted research</li>
              </ul>
              <div className="data-analyst-links">
                <a
                  className="button button-light"
                  href="/adam-mbori-data-analyst-cv.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  OPEN FULL CV <span aria-hidden="true">↗</span>
                </a>
                <a className="data-analyst-download" href="/adam-mbori-data-analyst-cv.pdf" download>
                  DOWNLOAD PDF <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section page-section" id="services" aria-labelledby="services-title">
        <div className="section-shell">
          <div className="services-heading-row">
            <div className="section-index section-index-dark">
              <span>03</span>
              <span>WHAT I LOVE TO BUILD</span>
            </div>
            <p className="services-heading-note">WEB DESIGN / DIGITAL EXPERIENCES</p>
          </div>
          <div className="services-feature-layout">
            <div className="services-heading-wrap">
              <h2 className="services-heading" id="services-title">
                Design-led.<br />Built to work.
              </h2>
            </div>
            <article className="service-feature">
              <div className="service-feature-meta">
                <span>01 / MY FOCUS</span>
                <span>DESIGN + DEVELOPMENT</span>
              </div>
              <h3 className="service-feature-title">Websites &amp; digital experiences</h3>
              <p className="paragraph-panel service-feature-copy">
                I build expressive, mobile-ready websites that make your offer clear and give customers an easy next step.
              </p>
              <a className="service-feature-link" href="#work">
                EXPLORE THE INTERACTIVE PREVIEW <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="work-section page-section" id="work" aria-labelledby="work-title">
        <div className="section-shell work-heading">
          <div className="section-index">
            <span>04</span>
            <span>INTERACTIVE WEBSITE PREVIEW</span>
          </div>
          <div className="work-title-row">
            <h2 className="editorial-heading" id="work-title">See what your site<br />could become.</h2>
            <p className="paragraph-panel">Enter a business name and compare six distinct directions for a polished small-business website. When one feels right, ask me for a free preview of your own.</p>
          </div>
        </div>
        <div className="section-shell">
          <WebsiteDemo />
          <BuildLab />
        </div>
      </section>

      <section className="contact-section page-section" id="contact" aria-labelledby="contact-title">
        <div className="section-shell contact-layout">
          <div className="section-index">
            <span>05</span>
            <span>THE NEXT IDEA</span>
          </div>
          <div className="contact-copy">
            <p className="section-eyebrow">HAVE A GOOD PROBLEM?</p>
            <h2 className="contact-heading" id="contact-title">Let&apos;s build<br />something useful.</h2>
            <p className="contact-intro paragraph-panel">
              Have a website, AI integration, or automation idea? Tell me what you&apos;re imagining. I&apos;d love to help make it real.
            </p>
            <a
              className="button button-light contact-button"
              href="mailto:adamfounder23@gmail.com?subject=Let%27s%20build%20something%20together"
            >
              START A PROJECT <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">ADAM MBORI.. <span>/ UNC BATMAN</span></a>
        <div className="footer-links">
          <a href="mailto:adamfounder23@gmail.com">EMAIL ↗</a>
          <a href="https://www.linkedin.com/in/adam-mbori-65468b350" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a href="https://github.com/Uncbatman" target="_blank" rel="noreferrer">GITHUB ↗</a>
        </div>
        <span className="footer-copyright">© 2026 ADAM MBORI..</span>
      </footer>
    </main>
  );
}
