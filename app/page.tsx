const projects = [
  {
    name: "LLMpk",
    year: "2026",
    href: "https://vita0818.github.io/LLM-pk/",
    description:
      "A configuration-level LLM leaderboard spanning capability, engineering, agents, search, price, and latency.",
  },
  {
    name: "Intatis",
    year: "2026",
    href: "https://github.com/Vita0818/Intatis",
    description:
      "An Apple-first, Swift-native local AI workspace for Chat, Code, Cowork, and headless workflows.",
  },
  {
    name: "Forgis",
    year: "2026",
    href: "https://github.com/Vita0818/Forgis",
    description:
      "A local code migration assistant built around a controlled file-tool runtime and explicit write boundaries.",
  },
  {
    name: "Agent7",
    year: "2026",
    href: "https://github.com/Vita0818/Agent7",
    description:
      "A system-level LLM agent shell for a jailbroken iPhone 7, pairing a daemon with a focused UIKit app.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="Vita, back to top">
            Vita
          </a>

          <nav aria-label="Primary navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a
              href="https://github.com/Vita0818"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main id="content" className="shell">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">Vita</h1>
          <p className="hero-statement">
            Independent developer building precise software for people and AI.
          </p>
          <p className="hero-detail">
            Focused on agent systems, native platforms, and tools that stay
            understandable.
          </p>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.name}>
                <div className="project-heading">
                  <h3>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.name}
                    </a>
                  </h3>
                  <span>{project.year}</span>
                </div>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <p className="about-copy">
            I build independent software across AI agents, native apps, and
            developer tools. I care about clear structure, strong defaults, and
            products that remain legible as they grow.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>Vita</p>
          <a
            href="https://github.com/Vita0818"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </footer>
    </>
  );
}
