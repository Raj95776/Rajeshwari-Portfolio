import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Code2,
  Sparkles,
  ExternalLink,
  GraduationCap,
  BriefcaseBusiness,
  Menu,
  X,
  Terminal,
  ChevronDown,
} from "lucide-react";

// ==========================================
// PERSONAL INFORMATION
// ==========================================

const skills = [
  { name: "Python", category: "Programming" },
  { name: "Java", category: "Programming" },
  { name: "JavaScript", category: "Programming" },
  { name: "React.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "Generative AI", category: "AI & Development" },
  { name: "REST APIs", category: "Backend" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
];

// ==========================================
// PROJECTS AND SCREENSHOTS
// ==========================================

const projects = [
  {
    number: "01",
    name: "ShadowHire AI",
    subtitle: "AI-Powered Recruitment Platform",
    description:
      "An AI-powered recruitment platform designed to streamline hiring workflows through intelligent resume analysis and AI integration.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
    ],
    icon: Sparkles,
    github: "https://github.com/Raj95776/ShadowHire--AI",
    screenshots: [
      {
        name: "Login & Authentication",
        image: "/MyProject/Screenshot%20(137).png",
      },
      {
        name: "Platform Analytics",
        image: "/MyProject/Screenshot%20(138).png",
      },
      {
        name: "User Performance Dashboard",
        image: "/MyProject/Screenshot%20(139).png",
      },
      {
        name: "AI Mock Interview",
        image: "/MyProject/Screenshot%20(140).png",
      },
      {
        name: "Job Simulation",
        image: "/MyProject/Screenshot%20(141).png",
      },
      {
        name: "Platform Workflow",
        image: "/MyProject/Screenshot%20(142).png",
      },
      {
        name: "Application Homepage",
        image: "/MyProject/Screenshot%20(143).png",
      },
    ],
  },
  {
    number: "02",
    name: "FIFO Inventory Management",
    subtitle: "Inventory & Database Management",
    description:
      "An inventory management solution focused on stock tracking and FIFO-based inventory management.",
    technologies: [
      "Software Development",
      "Database Management",
      "SQL",
    ],
    icon: Terminal,
    github: "https://github.com/Raj95776/Fifo_inventory_mgmt",
   screenshots: [
  {
    name: "Dashboard",
    image: "/MyProject/dashboard.jpeg",
  },
  {
    name: "Reports",
    image: "/MyProject/reports.jpeg",
  },
  {
    name: "Materials",
    image: "/MyProject/materials.jpeg",
  },
  {
    name: "Issue Notes",
    image: "/MyProject/issues.jpeg",
  },
  {
    name: "Goods Received Notes (GRNs)",
    image: "/MyProject/grns.jpeg",
  },
],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// ==========================================
// REUSABLE SECTION HEADING
// ==========================================

function SectionHeading({ eyebrow, title, highlight }) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-purple-400">
        {eyebrow}
      </p>

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {title}{" "}
        <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];
  useEffect(() => {
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setSelectedImage(null);
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, []);

  const cardStyle =
    "rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-xl transition duration-300 hover:border-purple-400/40 hover:bg-white/[0.06]";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080811] text-white">

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -left-40 top-20 h-96 w-96 rounded-full opacity-20 blur-[120px]"
          style={{ background: "#9333ea" }}
        />

        <div
          className="absolute -right-40 top-[40%] h-96 w-96 rounded-full opacity-15 blur-[120px]"
          style={{ background: "#2563eb" }}
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#080811]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

          <a href="#home" className="text-2xl font-black tracking-tight">
            RK<span className="text-purple-400">.</span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                className="text-sm text-gray-400 transition hover:text-purple-300"
              >
                {name}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center rounded-full border border-purple-400/40 px-5 py-2.5 text-sm transition hover:bg-purple-500/15 md:inline-flex"
          >
            Let's Connect <ArrowUpRight size={16} className="ml-2" />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-300 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#10101d] p-6 md:hidden">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-gray-300 transition hover:text-purple-400"
              >
                {name}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10">

        {/* HERO SECTION */}

        <section
          id="home"
          className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-12"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Open to Entry-Level Opportunities
            </div>

            <p className="mb-4 text-lg text-gray-400">
              Hello, I'm
            </p>

            <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-[86px]">
              Rajeshwari
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Kumari.
              </span>
            </h1>

            <h2 className="mt-8 text-xl font-semibold text-gray-200 sm:text-2xl">
              AI & Software Engineering Enthusiast
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
              MCA graduate from BIT Mesra, passionate about building
              intelligent applications and scalable software solutions.
              Exploring Generative AI, full-stack development and
              problem-solving.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-7 py-3.5 font-semibold shadow-lg shadow-purple-900/30 transition hover:-translate-y-1 hover:shadow-purple-500/30"
              >
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-purple-400 hover:bg-purple-500/10"
              >
                Contact Me
              </a>

              <a
                href="/Rajeshwari_Kumari_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-purple-400/50 px-7 py-3.5 font-semibold transition hover:bg-purple-500/15"
              >
                View Resume
                <ArrowUpRight size={18} />
              </a>
            </div>

            {/* SOCIAL LINKS */}

            <div className="mt-10 flex items-center gap-6">
              <a
                href="https://github.com/Raj95776"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-gray-400 transition hover:text-purple-300"
              >
                <Code2 size={21} />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rajeshwari-kumari-298032266/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-gray-400 transition hover:text-purple-300"
              >
                <BriefcaseBusiness size={21} />
                LinkedIn
              </a>

              <a
                href="mailto:rajeshwarikumari319@gmail.com"
                className="text-gray-400 transition hover:text-purple-300"
                aria-label="Email"
              >
                <Mail size={21} />
              </a>
            </div>
          </motion.div>

          {/* ANIMATED HERO VISUAL */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center"
          >
            <div className="absolute inset-5 animate-[spin_25s_linear_infinite] rounded-full border border-purple-400/20" />

            <div className="absolute inset-12 animate-[spin_18s_linear_infinite_reverse] rounded-full border border-blue-400/20" />

            <div className="absolute h-64 w-64 rounded-full bg-purple-600/25 blur-[90px]" />

            <div className="relative flex h-64 w-64 items-center justify-center rounded-[3rem] border border-white/10 bg-gradient-to-br from-purple-500/20 via-[#17152d] to-blue-500/20 shadow-2xl shadow-purple-900/40 backdrop-blur-xl">
              <div className="text-center">
                <Code2
                  size={76}
                  className="mx-auto mb-5 text-purple-300"
                />

                <p className="text-4xl font-black tracking-widest">
                  RK.
                </p>

                <p className="mt-3 text-xs uppercase tracking-[0.3em] text-gray-400">
                  Build · Learn · Create
                </p>
              </div>
            </div>

            <div className="absolute right-0 top-10 rounded-xl border border-white/10 bg-[#171527]/90 px-4 py-3 shadow-xl">
              <span className="text-sm font-semibold text-purple-300">
                AI + ML
              </span>
            </div>

            <div className="absolute bottom-12 left-0 rounded-xl border border-white/10 bg-[#171527]/90 px-4 py-3 shadow-xl">
              <span className="text-sm font-semibold text-blue-300">
                Full Stack
              </span>
            </div>
          </motion.div>
        </section>

        {/* ABOUT SECTION */}

        <section
          id="about"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-12"
        >
          <SectionHeading
            eyebrow="A little about me"
            title="Beyond the"
            highlight="Code."
          />

          <div className="grid gap-6 md:grid-cols-[1.4fr_0.8fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`${cardStyle} p-8 sm:p-10`}
            >
              <div className="mb-6 flex items-center gap-3">
                <Sparkles className="text-purple-400" size={25} />
                <h3 className="text-2xl font-bold">
                  My Journey
                </h3>
              </div>

              <p className="leading-8 text-gray-400">
                I am a Computer Applications graduate with a Master of
                Computer Applications from Birla Institute of Technology,
                Mesra. I enjoy transforming ideas into practical software
                solutions and exploring how Artificial Intelligence can
                make applications more useful, intelligent and accessible.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                My interests include full-stack development, Generative AI,
                database systems and creating technology that solves
                real-world problems.
              </p>
            </motion.div>

            <div className="grid gap-6">
              <div className={`${cardStyle} p-7`}>
                <GraduationCap
                  className="mb-4 text-purple-400"
                  size={29}
                />

                <p className="text-sm text-gray-500">
                  Education
                </p>

                <h3 className="mt-2 text-lg font-bold">
                  MCA Graduate
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  BIT Mesra, Ranchi
                </p>
              </div>

              <div className={`${cardStyle} p-7`}>
                <BriefcaseBusiness
                  className="mb-4 text-blue-400"
                  size={29}
                />

                <p className="text-sm text-gray-500">
                  Career Interest
                </p>

                <h3 className="mt-2 text-lg font-bold">
                  Software Engineering
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  AI · Full Stack · Development
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}

        <section
          id="experience"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-12"
        >
          <SectionHeading
            eyebrow="My professional journey"
            title="Experience &"
            highlight="Training."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`${cardStyle} p-7 sm:p-8`}
            >
              <div className="mb-5 flex items-center justify-between">
                <BriefcaseBusiness size={28} className="text-purple-400" />
                <span className="text-sm text-gray-500">
                  Jul 2025 – Sep 2025
                </span>
              </div>

              <h3 className="text-xl font-bold">
                AI Intern
              </h3>

              <p className="mt-2 font-medium text-purple-300">
                InternsElite
              </p>

              <p className="mt-4 leading-7 text-gray-400">
                Worked on AI-related development tasks and gained practical
                exposure to applying artificial intelligence concepts
                in software development.
              </p>

              <span className="mt-5 inline-block rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-200">
                Artificial Intelligence
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`${cardStyle} p-7 sm:p-8`}
            >
              <div className="mb-5 flex items-center justify-between">
                <BriefcaseBusiness size={28} className="text-blue-400" />
                <span className="text-sm text-gray-500">
                  May 2025 – Aug 2025
                </span>
              </div>

              <h3 className="text-xl font-bold">
                FinTech Intern
              </h3>

              <p className="mt-2 font-medium text-blue-300">
                Parker's Consulting & Ventures Pvt. Ltd.
              </p>

              <p className="mt-4 leading-7 text-gray-400">
                Gained industry exposure to financial technology and
                developed an understanding of technology-driven
                business processes.
              </p>

              <span className="mt-5 inline-block rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs text-blue-200">
                Financial Technology
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`${cardStyle} p-7 sm:p-8 lg:col-span-2`}
            >
              <div className="mb-5 flex items-center justify-between">
                <GraduationCap size={30} className="text-purple-400" />
                <span className="text-sm text-gray-500">
                  Jun 2024 – Jul 2024
                </span>
              </div>

              <h3 className="text-xl font-bold">
                Industrial Trainee – Robotics Automation & AI
              </h3>

              <p className="mt-2 font-medium text-purple-300">
                Robo-AI (My Equation)
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Backed by AIC GUSEC and Startup India
              </p>

              <p className="mt-4 leading-7 text-gray-400">
                Completed 30 days of hands-on training focused on
                robotics automation and artificial intelligence,
                gaining practical exposure to emerging technologies.
              </p>

              <span className="mt-5 inline-block rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-200">
                Robotics · Automation · AI
              </span>
            </motion.div>
          </div>
        </section>

        {/* SKILLS SECTION */}

        <section
          id="skills"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-12"
        >
          <SectionHeading
            eyebrow="My technical toolkit"
            title="Skills &"
            highlight="Technologies."
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -7, scale: 1.02 }}
                className={`${cardStyle} group p-5`}
              >
                <Code2
                  size={24}
                  className="mb-5 text-purple-400 transition group-hover:text-blue-300"
                />

                <h3 className="font-semibold">
                  {skill.name}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                  {skill.category}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section
          id="projects"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-12"
        >
          <SectionHeading
            eyebrow="Selected work"
            title="Things I've"
            highlight="Built."
          />

          <div className="grid gap-7 lg:grid-cols-2">
            {projects.map((project, index) => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.name}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  className={`${cardStyle} p-6 sm:p-7`}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="rounded-2xl bg-purple-500/10 p-4">
                      <Icon
                        size={30}
                        className="text-purple-300"
                      />
                    </div>

                    <span className="text-4xl font-black text-white/10">
                      {project.number}
                    </span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                    {project.subtitle}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-400">
                    {project.description}
                  </p>

                  {/* COMPACT PROJECT SCREENSHOTS */}

                  <div className="mt-6">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Project screenshots
                      </p>

                      <span className="text-xs text-gray-500">
                        {project.screenshots.length} images · Click to enlarge
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                      {project.screenshots.map((item) => (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setSelectedImage(item)}
                          aria-label={`View ${item.name} screenshot`}
                          title={item.name}
                         className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-purple-400/70 hover:shadow-lg hover:shadow-purple-500/20"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="h-16 w-full object-cover transition-transform duration-500 group-hover:scale-125 sm:h-20"
                          />

                          <span className="absolute inset-x-0 bottom-0 truncate bg-black/75 px-1 py-1 text-[9px] text-white opacity-0 transition group-hover:opacity-100">
                            {item.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* TECHNOLOGIES */}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-purple-400/20 bg-purple-500/[0.08] px-3 py-1.5 text-xs text-purple-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* GITHUB REPOSITORY */}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-purple-300 transition hover:text-white"
                  >
                    View Repository
                    <ExternalLink size={16} />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* CONTACT SECTION */}

        <section
          id="contact"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-28 pt-24 text-center lg:px-12"
        >
          <div
            className={`${cardStyle} relative overflow-hidden px-6 py-16 sm:px-12 sm:py-20`}
          >
            <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[90px]" />

            <div className="relative">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-purple-400">
                Have an opportunity?
              </p>

              <h2 className="text-4xl font-black sm:text-6xl">
                Let's Build Something
                <span className="mt-2 block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Amazing Together.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-400">
                Interested in connecting about Software Engineering,
                Generative AI or Full-Stack Development opportunities?
                I'd love to hear from you.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href="https://www.linkedin.com/in/rajeshwari-kumari-298032266/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-purple-600 px-6 py-3 transition hover:bg-purple-700"
                >
                  LinkedIn
                </a>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=rajeshwarikumari319@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 px-6 py-3 transition hover:bg-white/10"
                >
                  Gmail
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

{/* PREMIUM IMAGE PREVIEW MODAL */}

<AnimatePresence>
  {selectedImage && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      onClick={() => setSelectedImage(null)}
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedImage.name} preview`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-5xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-purple-400">
              Project Preview
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">
              {selectedImage.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:rotate-90 hover:border-purple-400 hover:bg-purple-500/20"
            aria-label="Close image preview"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#10101d] p-2 shadow-2xl shadow-purple-900/30">
          <img
            src={selectedImage.image}
            alt={selectedImage.name}
            className="max-h-[75vh] w-full rounded-xl object-contain"
          />
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          Click outside the preview to close
        </p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
       
      {/* FOOTER */}

      <footer className="relative z-10 border-t border-white/[0.08] px-6 py-8 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Rajeshwari Kumari.
          <span className="text-purple-400">
            {" "}Built with React.
          </span>
        </p>

        <a
          href="#home"
          className="mt-3 inline-flex items-center gap-1 text-xs text-gray-500 transition hover:text-purple-300"
        >
          Back to top
          <ChevronDown className="rotate-180" size={14} />
        </a>
      </footer>
    </div>
  );
}

export default App;