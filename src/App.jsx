import { useEffect, useState } from "react";
import { projects } from "./projects.js";
import { applyColormindTheme } from "./theme.js";

function ProjectCard({ title, image, description, tags, links }) {
  // Clicking the picture opens the project's first link, if it has one
  const mainLink = links[0];

  const picture = image ? (
    <img
      src={`${import.meta.env.BASE_URL}project-images/${image}`}
      alt={`${title} preview`}
      loading="lazy"
    />
  ) : (
    <div className="placeholder" aria-hidden="true">{title}</div>
  );

  return (
    <article className="card">
      {mainLink ? (
        <a
          className="picture"
          href={mainLink.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title}: ${mainLink.label}`}
        >
          {picture}
        </a>
      ) : (
        <div className="picture">{picture}</div>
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
  const [loading, setLoading] = useState(true);

  // A new color scheme on every page load
  useEffect(() => {
    const controller = new AbortController();
    // Don't keep visitors waiting if Colormind is slow
    const timeout = setTimeout(() => controller.abort(), 4000);

    applyColormindTheme(controller.signal)
      .catch((error) => console.warn("Using default colors:", error))
      .finally(() => {
        clearTimeout(timeout);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading" role="status">
        <div className="spinner" aria-hidden="true" />
        Loading…
      </div>
    );
  }

  return (
    <>
      <TopBar />

      <main className="wrap">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
        </div>
      </main>
    </>
  );
}
