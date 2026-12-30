import ContactForm from "@/components/ContactForm";

const GITHUB = "https://github.com/kktejas07";
const LINKEDIN = "https://linkedin.com/in/krishna-chintakayala-9412181a3";

const experience = [
  {
    role: "Android Lead",
    company: "U.S. Bank",
    period: "Jan 2023 — Present",
    place: "Remote · New York City metro",
    note: "Leading Android engineering at one of the largest U.S. banks — Kotlin, architecture, and delivery for consumer banking apps.",
  },
  {
    role: "Android Developer",
    company: "Wells Fargo",
    period: "Mar 2021 — Dec 2022",
    place: "New Jersey, US",
    note: "Built and shipped Android features for enterprise banking at scale.",
  },
  {
    role: "Android Engineer",
    company: "PayPal",
    period: "Mar 2020 — Feb 2021",
    place: "San Jose, CA",
    note: "Payments experiences on Android for millions of users.",
  },
  {
    role: "Sr. Android Developer",
    company: "Verizon",
    period: "Dec 2018 — Feb 2020",
    place: "Atlanta, GA",
    note: "Android apps for one of the largest U.S. telecom operators.",
  },
  {
    role: "Software Engineer",
    company: "Synchronoss Technologies",
    period: "Dec 2016 — Nov 2018",
    place: "Greater New York City Area",
    note: "Software engineering across mobile and backend systems.",
  },
  {
    role: "Android Developer",
    company: "PayPal",
    period: "Mar 2015 — Nov 2016",
    place: "San Francisco Bay Area",
    note: "Early Android work in consumer payments.",
  },
];

const skills = [
  {
    title: "Mobile",
    items: ["Android", "Kotlin", "Java", "Ionic", "React Native (Expo)"],
  },
  {
    title: "Web & Backend",
    items: ["TypeScript", "React", "Angular", "Node.js", "JavaScript", "Python", "FastAPI"],
  },
  {
    title: "Cloud, Data & DevOps",
    items: ["AWS", "Docker", "PostgreSQL", "Dokploy", "GitHub"],
  },
  {
    title: "Quality & Security",
    items: ["Appium", "Certified CEH (Ethical Hacker)", "AWS Certified Solutions Architect", "ISC2 Chapter Member"],
  },
];

const projects = [
  {
    name: "AI AXISS Inc",
    url: "https://github.com/kktejas07/aiaxiss",
    stack: "React · TypeScript · Tailwind · Node.js · PostgreSQL",
    blurb:
      "Company website with its backend API — 22 pages plus a blog, dark/light themes, Express API and a Dokploy-managed PostgreSQL database.",
  },
  {
    name: "Databunk",
    url: "https://github.com/kktejas07/databunk",
    stack: "Expo · Node.js · Express · Prisma · PostgreSQL",
    blurb:
      "Production-ready coming-soon page: launch countdown, live waitlist counter, and every email signup stored in PostgreSQL.",
  },
  {
    name: "Tap Tap",
    url: "https://github.com/kktejas07/taptap",
    stack: "Expo · React Native · FastAPI · PostgreSQL",
    blurb:
      "Take card taps and UPI payments on a phone — no card machine. Merchant app plus a payments API with a mock provider for local work.",
  },
  {
    name: "TAndroidAssessment",
    url: "https://github.com/kktejas07/TAndroidAssessment",
    stack: "Android",
    blurb: "Android assessment project from earlier in the career — see the repo on GitHub.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">KC<span>.</span></a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="avatar"
            src="https://avatars.githubusercontent.com/u/43456492?v=4"
            alt="Portrait of Krishna Chintakayala"
            width={144}
            height={144}
          />
          <p className="eyebrow">Android Lead @ U.S. Bank · New York City metro</p>
          <h1>
            Krishna Chintakayala
          </h1>
          <p className="lede">
            I build Android apps and the full-stack systems behind them — from an empty
            screen to something people rely on every day. Turning ideas into reality.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">Get in touch</a>
            <a className="btn btn-ghost" href="#projects">See my work</a>
          </div>
          <div className="hero-links">
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <h2>About</h2>
          <div className="about-grid">
            <p>
              Android Lead at <strong>U.S. Bank</strong> (since Jan 2023), with a career
              across Wells Fargo, PayPal (twice), Verizon and Synchronoss in fintech and
              enterprise. Day to day that means Kotlin and Java on Android, TypeScript,
              React and Node.js on the web, and AWS underneath it all.
            </p>
            <ul className="facts">
              <li><span>Based</span> New York City Metropolitan Area, US</li>
              <li><span>Education</span> M.S. Computer Science — Rivier University · B.Tech CS — JNTUH</li>
              <li><span>Certifications</span> AWS Certified Solutions Architect · Certified CEH</li>
              <li><span>Community</span> ISC2 Chapter Member</li>
              <li><span>Status</span> Open to work — on-site, remote or hybrid</li>
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <h2>Experience</h2>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`}>
                <div className="timeline-head">
                  <h3>
                    {job.role} <span className="company">@ {job.company}</span>
                  </h3>
                  <time>{job.period}</time>
                </div>
                <p className="place">{job.place}</p>
                <p>{job.note}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="card-grid">
            {skills.map((group) => (
              <article key={group.title} className="card">
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="card-grid">
            {projects.map((project) => (
              <article key={project.name} className="card">
                <h3>
                  <a href={project.url} target="_blank" rel="noreferrer">
                    {project.name} <span aria-hidden="true">↗</span>
                  </a>
                </h3>
                <p className="stack">{project.stack}</p>
                <p>{project.blurb}</p>
              </article>
            ))}
          </div>
          <p className="more-link">
            More experiments on <a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <h2>Contact</h2>
          <p className="section-intro">
            Roles, projects, or just a chat about Android — send a message below.
            It&apos;s stored in the site&apos;s database and emailed to me.
          </p>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} Krishna Chintakayala ·{" "}
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a> ·{" "}
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
        </p>
        <p className="footer-note">Built with Next.js · Hosted on Dokploy</p>
      </footer>
    </>
  );
}
