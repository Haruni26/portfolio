import Image from "next/image";

const contacts = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aaron-ns" },
  { label: "GitHub", href: "https://github.com/Haruni26" },
];

const projects = [
  {
    title: "Junkanoo",
    image: "junkanoo",
    description:
      "A site briefly talking about the history of Junkanoo in The Bahamas.",
    stack: ["Next.js", "Tailwind CSS"],
    demo: "https://junkanoo-site.vercel.app/",
    source: "https://github.com/Haruni26/junkanoo-site",
  },
  {
    title: "I.R.I.S. - NASA Space Apps",
    image: "iris",
    description:
      "A site where you're able to enter sky coordinates to compare SPHEREx observations across time.",
    stack: ["React", "Vite", "Tailwind CSS", "FastAPI"],
    demo: "https://nasa-space-apps-challenge-2026.vercel.app/",
    source: "https://github.com/Haruni26/nasa-space-apps-challenge-2026",
  },
  {
    title: "Woodland Conservation",
    image: "woodland",
    description:
      "A site talking about the Woodland Conservation Area in St. Margaret’s Bay.",
    stack: ["React", "Vite", "Tailwind CSS"],
    demo: "https://software-engineering-project-2026-tau.vercel.app/",
    source: "https://github.com/Haruni26/software-engineering-project-2026",
  },
  {
    title: "Maze Duel",
    image: "maze",
    description:
      " A two player shared keyboard game where you can pick a fighter and face off in one of four maze arenas.",
    stack: ["Unity", "C#"],
    source: "https://github.com/Mxxde-e/Maze_Duel",
  },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { title, image, description, stack, demo, source } = project;
  return (
    <article className="glass">
      <Image
        src={`/images/${image}.webp`}
        width={1120}
        height={700}
        sizes="(max-width: 719px) 92vw, (max-width: 1080px) 45vw, 490px"
        alt={`${title} ${demo ? "homepage" : "gameplay"}`}
      />
      <div className="details">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul>
          {stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <div className="links">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${title}`}
            >
              Live demo
            </a>
          )}
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} on GitHub`}
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div>
          <h1 id="hero-name">
            Aaron Seymour<b>.</b>
          </h1>
          <p>
            CS Student <span>·</span> Software Developer
          </p>
          <a className="glass" href="#projects">
            View projects <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section id="about">
        <h2>About me</h2>
        <div>
          <p>
            I’m a computer science student from The Bahamas studying in Halifax.
            I build simple interfaces and the systems behind them, with a focus
            on making information clear and accurate.
          </p>
          <p>
            Outside of coding, I’m into travel, aircraft, music and photography.
          </p>
        </div>
      </section>
      <section id="projects">
        <h2>Selected projects</h2>
        <div className="cards">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.image} />
          ))}
        </div>
      </section>
      <section id="contact">
        <h2>
          Let’s connect<b>.</b>
        </h2>
        <div className="links">
          {contacts.map(({ label, href }) =>
            href ? (
              <a key={label} href={href}>
                {label}
              </a>
            ) : (
              <span key={label} aria-disabled="true" title="Coming soon">
                {label}
              </span>
            ),
          )}
        </div>
      </section>
    </main>
  );
}
