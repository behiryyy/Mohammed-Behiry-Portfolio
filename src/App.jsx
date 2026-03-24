const profile = {
  name: "Mohammed Behiry",
  title: "Artificial Intelligence Student",
  location: "Deggendorf, Germany",
  email: "elbehiry021@gmail.com",
  phone: "+49 172 8492684",
  availability: "Open to internships in AI, software engineering, embedded systems, and research support.",
  intro:
    "I build practical systems that connect software with real-world problem solving, from embedded control projects to databases and object-oriented Python applications.",
  summary:
    "I am currently studying B.Sc. Artificial Intelligence at Technische Hochschule Deggendorf after completing two years of undergraduate AI studies in Egypt. My academic work has strengthened my foundation in programming, data structures, databases, embedded systems, software engineering, and computer vision.",
  githubUrl: "https://github.com/behiryyy",
  linkedinUrl: "https://www.linkedin.com/in/your-profile",
  cvUrl: "/mohammed-behiry-cv.pdf",
};

const highlights = [
  "2 AI study experiences across Germany and Egypt",
  "Hands-on projects in embedded systems, SQL, Python, and C",
  "Strong coursework in OOP, data structures, software engineering, and computer vision",
];

const education = [
  {
    school: "Technische Hochschule Deggendorf (THD)",
    degree: "B.Sc. in Artificial Intelligence",
    period: "Oct 2025 - Present",
    details:
      "Currently in the 2nd semester. Coursework includes Mathematics 2, Programming 2, Internet Technologies, Software Engineering, and Computer Vision.",
  },
  {
    school: "Arab Academy for Science, Technology and Maritime Transport",
    degree: "Undergraduate Studies in Artificial Intelligence",
    period: "Sep 2023 - Jul 2025",
    details:
      "Completed two academic years covering AI, data science, object-oriented programming, data structures and algorithms, database systems, computer organization, electronics, and digital logic design.",
  },
];

const projects = [
  {
    name: "Distance Measurement and Control System",
    stack: "ATmega32, Embedded C, Ultrasonic Sensor, LCD, LED",
    description:
      "Built an embedded system that measured distance in real time and triggered an LED alert whenever an object crossed a defined threshold.",
    impact:
      "Strengthened my understanding of sensor interfacing, embedded control logic, and hardware-software integration.",
  },
  {
    name: "Baseline Tennis Academy Database",
    stack: "MySQL, SQL, ER Modeling",
    description:
      "Designed a relational database for players, coaches, memberships, training sessions, equipment, and maintenance records.",
    impact:
      "Delivered a structured schema with key relationships and improved my practical database design workflow.",
  },
  {
    name: "University Management System",
    stack: "Python, OOP",
    description:
      "Developed a menu-driven academic management system with inheritance, polymorphism, and class-based architecture.",
    impact:
      "Implemented add, update, delete, display, and GPA-based sorting features while practicing clean object-oriented modeling.",
  },
  {
    name: "Queue Simulation Project",
    stack: "C, Data Structures",
    description:
      "Implemented a queue-based simulation using linked structures and dynamic memory allocation to model task arrivals and service times.",
    impact:
      "Calculated average waiting time and built stronger instincts around simulation logic and efficient problem solving.",
  },
];

const skills = [
  "Python",
  "C",
  "SQL",
  "Embedded C",
  "Object-Oriented Programming",
  "Data Structures",
  "Database Design",
  "MySQL",
  "phpMyAdmin",
  "ATmega32",
  "Proteus",
  "Cisco Packet Tracer",
  "AI Fundamentals",
  "Computer Vision",
  "Software Engineering",
];

const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Deutsch", level: "A1" },
];

const strengths = [
  {
    title: "Analytical mindset",
    text: "I enjoy turning coursework and technical requirements into clear, structured solutions that are easy to test and improve.",
  },
  {
    title: "Practical builder",
    text: "My projects are not only theoretical. I like implementing real systems in code, hardware, and databases.",
  },
  {
    title: "Internship ready",
    text: "I am looking for opportunities where I can contribute fast, learn from strong teams, and grow through meaningful engineering work.",
  },
];

function SectionTitle({ eyebrow, title, copy }) {
  return (
    <div className="section-title">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      <span>{copy}</span>
    </div>
  );
}

function App() {
  return (
    <div className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="hero">
        <nav className="topbar">
          <div className="brand">
            <span className="brand-mark">MB</span>
            <div>
              <strong>{profile.name}</strong>
              <small>AI Student Portfolio</small>
            </div>
          </div>
          <div className="nav-actions">
            <a href={profile.cvUrl} target="_blank" rel="noreferrer">
              Download CV
            </a>
            <a href={`mailto:${profile.email}`} className="button-primary">
              Contact Me
            </a>
          </div>
        </nav>

        <div className="hero-grid">
          <section className="hero-copy glass-card">
            <p className="eyebrow">Internship Portfolio</p>
            <h1>
              {profile.name}
              <span>{profile.title}</span>
            </h1>
            <p className="hero-text">{profile.intro}</p>
            <p className="hero-subtext">{profile.summary}</p>
            <div className="hero-cta">
              <a href={`mailto:${profile.email}`} className="button-primary">
                Let&apos;s Talk
              </a>
              <a href="#projects" className="button-secondary">
                View Projects
              </a>
            </div>
          </section>

          <aside className="hero-panel glass-card">
            <div className="stat-grid">
              <article>
                <span>Based in</span>
                <strong>{profile.location}</strong>
              </article>
              <article>
                <span>Focus</span>
                <strong>AI + Software + Embedded</strong>
              </article>
              <article>
                <span>Status</span>
                <strong>Applying for internships</strong>
              </article>
              <article>
                <span>Languages</span>
                <strong>Arabic, English, Deutsch</strong>
              </article>
            </div>
            <div className="hero-note">
              <p>What I bring</p>
              <ul>
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section className="about section-grid">
          <div className="glass-card intro-card">
            <SectionTitle
              eyebrow="About Me"
              title="A student portfolio designed to feel focused, credible, and ready for recruiters."
              copy={profile.availability}
            />
          </div>
          <div className="strength-grid">
            {strengths.map((strength) => (
              <article className="glass-card strength-card" key={strength.title}>
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="timeline-block">
          <SectionTitle
            eyebrow="Education"
            title="Academic path"
            copy="A strong AI foundation across two institutions, with hands-on technical coursework and project-based learning."
          />
          <div className="timeline">
            {education.map((item) => (
              <article className="glass-card timeline-card" key={item.school}>
                <span className="timeline-period">{item.period}</span>
                <h3>{item.school}</h3>
                <h4>{item.degree}</h4>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-block" id="projects">
          <SectionTitle
            eyebrow="Projects"
            title="Technical work that shows how I build."
            copy="Each project below reflects coursework translated into practical implementation and problem solving."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card glass-card" key={project.name}>
                <p className="project-stack">{project.stack}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-impact">
                  <span>What it shows</span>
                  <p>{project.impact}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-block">
          <div className="skills-copy">
            <SectionTitle
              eyebrow="Skills"
              title="Core skills for internship roles"
              copy="A balanced profile across software, databases, embedded systems, and foundational AI study."
            />
          </div>
          <div className="skills-panel glass-card">
            <div className="chip-grid">
              {skills.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="languages-block">
          <SectionTitle
            eyebrow="Communication"
            title="Languages"
            copy="Comfortable working in multilingual academic and professional settings."
          />
          <div className="language-grid">
            {languages.map((language) => (
              <article className="glass-card language-card" key={language.name}>
                <h3>{language.name}</h3>
                <p>{language.level}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-card glass-card">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build something valuable together.</h2>
            <span>
              I am currently looking for internship opportunities where I can contribute,
              learn quickly, and grow in a strong engineering environment.
            </span>
          </div>
          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="button-primary">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="button-secondary">
              {profile.phone}
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
