import { projects, skills } from "./projects.js";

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

export default function App() {
  return (
    <>
      <header className="wrap">
        <h1>Connor Decan</h1>
        <p>Software projects: games, desktop and web applications, and machine learning.</p>
        <a className="button" href="https://github.com/cdecan" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </header>

      <main className="wrap">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
        </div>

        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </main>

      <footer className="wrap">
        <a href="https://github.com/cdecan/folder" target="_blank" rel="noreferrer">
          Source code for this site
        </a>
      </footer>
    </>
  );
}
