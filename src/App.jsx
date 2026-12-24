import { useEffect, useState } from "react";
import { projects } from "./projects.js";

function ProjectCard({ title, image, description, tags, links }) {
  return (
    <article className="card">
      {image ? (
        <img
          src={`${import.meta.env.BASE_URL}project-images/${image}`}
          alt={`${title} preview`}
          loading="lazy"
        />
      ) : (
        <div className="placeholder" aria-hidden="true">{title}</div>
      )}
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="links">
          {links.length ? (
            links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            ))
          ) : (
            <span>Currently unavailable</span>
          )}
        </div>
      </div>
    </article>
  );
}

// How far down (in pixels) you can scroll before the top bar slides away
const HIDE_AFTER = 300;

function TopBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > HIDE_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={hidden ? "topbar hidden" : "topbar"}>
      <a href="https://github.com/cdecan" target="_blank" rel="noreferrer">
        <picture>
          <source
            srcSet={`${import.meta.env.BASE_URL}logos/github-mark-white.png`}
            media="(prefers-color-scheme: dark)"
          />
          <img
            className="icon"
            src={`${import.meta.env.BASE_URL}logos/github-mark.png`}
            alt="Connor Decan on GitHub"
          />
        </picture>
      </a>
      <h1>Connor Decan</h1>
      <a href="https://github.com/cdecan/mysite" target="_blank" rel="noreferrer">Source code</a>
    </header>
  );
}

export default function App() {
  return (
    <>
      <TopBar />

      <main className="wrap">
        <p className="intro">Software projects: games, desktop and web applications, and machine learning.</p>
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
        </div>
      </main>
    </>
  );
}
