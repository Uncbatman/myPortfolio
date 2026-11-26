const projects = [
  {
    name: "Clarks-Website",
    label: "E-COMMERCE / WEB DESIGN",
    description:
      "A shoe-store website template designed to present products in a clear, retail-focused experience.",
    href: "https://github.com/Uncbatman/Clarks-Website",
    visibility: "PUBLIC REPOSITORY",
    action: "VIEW REPOSITORY",
  },
  {
    name: "SuperEmail",
    label: "EMAIL OUTREACH AUTOMATION",
    description:
      "An automated outreach pipeline powered by Node.js, the Gmail API, and Google Sheets.",
    href: "https://github.com/Uncbatman/SuperEmail",
    visibility: "PUBLIC REPOSITORY",
    action: "VIEW REPOSITORY",
  },
  {
    name: "EdgarEvents",
    label: "EVENT PLANNING / DECOR",
    description:
      "An event services site for decor and planning, with service details and a consultation request flow.",
    href: "https://github.com/Uncbatman/EdgarEvents",
    visibility: "PUBLIC REPOSITORY",
    action: "VIEW REPOSITORY",
  },
  {
    name: "Stylez-Smile",
    label: "BARBERSHOP / SALON / SPA",
    description:
      "A business website for professional barbering, hair salon, and beauty spa services.",
    href: "https://github.com/Uncbatman/Stylez-Smile",
    visibility: "PUBLIC REPOSITORY",
    action: "VIEW REPOSITORY",
  },
  {
    name: "gig_scanner",
    label: "PRIVATE / JOB DISCOVERY",
    description:
      "Scans Upwork's Web Dev and Scripts RSS feed for immediate, small fixed-price contracts under $100.",
    href: "mailto:adamfounder23@gmail.com?subject=Ask%20about%20gig_scanner",
    visibility: "PRIVATE PROJECT",
    action: "ASK ABOUT THIS PROJECT",
  },
];

export default function BuildLab() {
  return (
    <section className="build-lab" aria-labelledby="build-lab-title">
      <div className="build-lab-heading">
        <div>
          <p className="section-eyebrow">SELECTED WORK / WEBSITES / TOOLS</p>
          <h3 id="build-lab-title">Selected work.</h3>
        </div>
        <p className="paragraph-panel">
          A few projects from my GitHub, from focused business websites to tools that make work easier.
        </p>
      </div>
      <div className="experiment-grid">
        {projects.map((project, index) => (
          <a
            className="experiment-card"
            href={project.href}
            key={project.name}
            rel={project.visibility === "PUBLIC REPOSITORY" ? "noreferrer" : undefined}
            target={project.visibility === "PUBLIC REPOSITORY" ? "_blank" : undefined}
          >
            <div className="experiment-card-top">
              <span>0{index + 1} / {project.visibility}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <p className="experiment-label">{project.label}</p>
            <h4>{project.name}</h4>
            <p className="experiment-description paragraph-panel">{project.description}</p>
            <span className="experiment-link">{project.action} <span aria-hidden="true">→</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
