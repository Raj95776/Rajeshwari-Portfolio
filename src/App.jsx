import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  GraduationCap,
  Mail,
  Menu,
  X,
  Code2,
  BriefcaseBusiness,
  Download,
} from "lucide-react";

const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const experiences = [
  {
    period: "Jul 2025 — Sep 2025",
    role: "Artificial Intelligence Intern",
    company: "InternsElite",
    detail:
      "Completed an internship focused on AI concepts and their practical applications.",
  },
  {
    period: "May 2025 — Aug 2025",
    role: "FinTech Intern",
    company: "Parker's Consulting & Ventures Pvt. Ltd.",
    detail:
      "Worked around fintech concepts, digital payments and API integrations while developing an understanding of technology-driven business processes.",
  },
  {
    period: "Jun 2024 — Jul 2024",
    role: "Industrial Trainee — Robotics Automation & AI",
    company: "Robo-AI (My Equation)",
    detail:
      "Completed 30 days of hands-on training in robotics automation, software simulation and AI-driven applications. The programme was backed by AIC GUSEC and Startup India.",
  },
];

const skillGroups = [
  {
    title: "Programming",
    description: "Languages and fundamentals",
    items: ["JavaScript", "Java", "C/C++", "Python (foundational)"],
  },
  {
    title: "Frontend",
    description: "Interfaces and user experience",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    title: "Backend & APIs",
    description: "Application logic and integrations",
    items: [
      "Node.js",
      "Next.js API Routes",
      "REST APIs",
      "Axios",
      "Google Gemini API",
    ],
  },
  {
    title: "Data & Tools",
    description: "Storage and development workflow",
    items: [
      "MongoDB",
      "SQL",
      "PostgreSQL (academic familiarity)",
      "Git",
      "GitHub",
      "Debugging",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "ShadowHire AI",
    kind: "AI-powered job readiness platform",
    intro:
      "A job-preparation platform that brings resume feedback and interview practice into one place.",
    contribution:
      "Built with the MERN stack and Google Gemini API. The project includes PDF/DOCX resume parsing, AI-generated resume analysis, mock interview flows, feedback, XP levels and personalised learning paths. I also tested how the interface responds when the AI service returns an empty response.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    repository: "https://github.com/Raj95776/ShadowHire--AI",
    screenshots: [
      { name: "Login & authentication", src: "/MyProject/Screenshot%20(137).png" },
      { name: "Platform analytics", src: "/MyProject/Screenshot%20(138).png" },
      { name: "User dashboard", src: "/MyProject/Screenshot%20(139).png" },
      { name: "AI mock interview", src: "/MyProject/Screenshot%20(140).png" },
      { name: "Job simulation", src: "/MyProject/Screenshot%20(141).png" },
      { name: "Platform workflow", src: "/MyProject/Screenshot%20(142).png" },
      { name: "Application homepage", src: "/MyProject/Screenshot%20(143).png" },
    ],
  },
  {
    number: "02",
    name: "FIFO Inventory Management",
    kind: "Inventory and database management",
    intro:
      "An inventory management system focused on stock visibility and a first-in, first-out workflow.",
    contribution:
      "Developed a database-backed inventory solution with stock-monitoring dashboards and demand-forecasting functionality. The project report records improvements in stock-tracking accuracy and reduced stock-out risk.",
    stack: ["SQL", "Database Management", "Inventory Workflows"],
    repository: "https://github.com/Raj95776/Fifo_inventory_mgmt",
    screenshots: [
      { name: "Dashboard", src: "/MyProject/dashboard.jpeg" },
      { name: "Reports", src: "/MyProject/reports.jpeg" },
      { name: "Materials", src: "/MyProject/materials.jpeg" },
      { name: "Issue notes", src: "/MyProject/issues.jpeg" },
      { name: "Goods received notes", src: "/MyProject/grns.jpeg" },
    ],
  },
];

function SectionTitle({ kicker, children }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{kicker}</p>
      <h2>{children}</h2>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="site-shell">
      {/* NAVIGATION */}

      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label="Rajeshwari Kumari home">
            rk<span>.</span>
          </a>

          <div className="desktop-nav">
            {navigation.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>

          <a className="nav-contact" href="#contact">
            Say hello <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-nav">
            {navigation.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* HERO */}

        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            

            <p className="hello-line">Hello, I'm</p>

            <h1>
              Rajeshwari
              <br />
              <em>Kumari.</em>
            </h1>

            <p className="hero-role">
              Software Developer <span>|</span> AI Enthusiast
            </p>

            <p className="hero-description">
              An MCA graduate passionate about building useful software,
              exploring AI applications, and turning ideas into thoughtful,
              user-friendly products.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-outline"
                href="/Rajeshwari_Kumari_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={16} /> View résumé
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Raj95776"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 size={17} /> GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rajeshwari-kumari-298032266/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BriefcaseBusiness size={17} /> LinkedIn
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rajeshwarikumari319@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail size={17} /> Email
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-backdrop" />
            <div className="portrait-blush" />
            <div className="portrait-frame">
              <img
                src="/Rajeshwari-Kumari-Photo.jpg"
                alt="Rajeshwari Kumari"
                className="portrait-image"
              />
            </div>

            <div className="portrait-caption">
              <span>RAJESHWARI KUMARI</span>
              <span>MCA · BIT MESRA</span>
            </div>

            </div>
          <div className="hero-footnote">
            <span>BASED IN INDIA</span>
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        {/* ABOUT */}

        <section className="section-wrap section-block" id="about">
          <SectionTitle kicker="A little introduction">
            A bit about me<span className="period">.</span>
          </SectionTitle>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I like learning how things work—and then making something
                useful with that knowledge.
              </p>

              <p>
                I completed my Master of Computer Applications at Birla
                Institute of Technology, Mesra. Through academic work,
                internships and personal projects, I have explored web
                development, databases and AI integrations.
              </p>

              <p>
                I'm especially curious about applied LLM systems and the
                engineering decisions that make an application reliable and
                easy to use. I'm at the beginning of my professional journey
                and keen to keep learning through real product work.
              </p>
            </div>

            <aside className="education-card">
              <div className="education-icon">
                <GraduationCap size={23} />
              </div>

              <p className="eyebrow">Education</p>

              <div className="education-item">
                <strong>Master of Computer Applications</strong>
                <span>BIT Mesra · 2026</span>
                <small>CGPA 7.08 / 10</small>
              </div>

              <div className="education-rule" />

              <div className="education-item">
                <strong>Bachelor of Computer Applications</strong>
                <span>BIT Mesra · 2024</span>
                <small>CGPA 7.43 / 10</small>
              </div>
            </aside>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section className="section-wrap section-block" id="experience">
          <SectionTitle kicker="Where I've learned">
            Experience & training<span className="period">.</span>
          </SectionTitle>

          <div className="timeline">
            {experiences.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-index">0{index + 1}</div>

                <div className="timeline-content">
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}

        <section className="section-wrap section-block" id="skills">
          <SectionTitle kicker="Tools I work with">
            My toolkit<span className="period">.</span>
          </SectionTitle>

          <p className="section-intro">
            A mix of languages, frameworks and tools I've used in projects,
            coursework and experimentation.
          </p>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>

                <div className="skill-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <section className="section-wrap section-block" id="projects">
          <SectionTitle kicker="Selected work">
            A few things I've built<span className="period">.</span>
          </SectionTitle>

          <p className="section-intro">
            A closer look at projects where I put what I was learning into
            practice.
          </p>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-entry" key={project.number}>
                <div className="project-heading">
                  <span className="project-number">{project.number}</span>

                  <div>
                    <p className="eyebrow">{project.kind}</p>
                    <h3>{project.name}</h3>
                  </div>

                  <a
                    className="project-repo"
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View GitHub <ArrowUpRight size={16} />
                  </a>
                </div>

                <div className="project-body">
                  <div className="project-story">
                    <p className="project-intro">{project.intro}</p>
                    <p>{project.contribution}</p>

                    <div className="project-stack">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-gallery-wrap">
                    <div className="gallery-label">
                      <span>PROJECT SCREENSHOTS</span>
                      <span>{project.screenshots.length} images</span>
                    </div>

                    <div className="project-gallery">
                      {project.screenshots.map((image) => (
                        <button
                          className="screenshot-button"
                          type="button"
                          key={image.name}
                          onClick={() => setSelectedImage(image)}
                          aria-label={`Enlarge ${image.name}`}
                        >
                          <img
                            src={image.src}
                            alt={image.name}
                            loading="lazy"
                          />
                          <span>{image.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow">Have something in mind?</p>

            <h2>
              Let's make
              <br />
              <em>something useful.</em>
            </h2>

            <p>
              I'm looking for opportunities to contribute, learn and grow in
              software engineering and applied AI. If you think there could be
              a fit, I'd be happy to connect.
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rajeshwarikumari319@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Write me an email <ArrowUpRight size={16} />
              </a>

              <a
                href="https://www.linkedin.com/in/rajeshwari-kumari-298032266/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ExternalLink size={14} />
              </a>

              <a
                href="https://github.com/Raj95776"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home">
          rk<span>.</span>
        </a>

        <p>
          Designed and built by Rajeshwari Kumari · {new Date().getFullYear()}
        </p>

        <a href="#home">Back to top ↑</a>
      </footer>

      {/* PROJECT IMAGE PREVIEW */}

      {selectedImage && (
        <div
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.name} screenshot`}
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="image-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <span>{selectedImage.name}</span>

              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close preview"
              >
                <X />
              </button>
            </div>

            <img src={selectedImage.src} alt={selectedImage.name} />

            <p>Click outside the image to close</p>
          </div>
        </div>
      )}
    </div>
  );
}