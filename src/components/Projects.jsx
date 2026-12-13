import Reveal from "./Reveal.jsx";

export default function Projects({ items }) {
  if (!items) return null;

  return (
    <section id="projects" className="container section" aria-labelledby="proj-heading">
      <Reveal as="p" className="section__eyebrow mono">
        §3 Projects
      </Reveal>
      <Reveal as="h2" id="proj-heading" className="section__title">
        Selected work
      </Reveal>
      <Reveal as="p" className="section__note">
        Selected projects and course assignments. See everything on{" "}
        <a href="https://github.com/mosipamo" target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </Reveal>

      <div className="project-list">
        {items.map((project, index) => (
          <Reveal
            as="article"
            className="project-entry"
            key={project.id}
            delay={index * 90}
          >
            <div className="project-entry__meta">
              <span className="project-entry__index mono" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="project-entry__period mono">{project.period}</p>
              <ul className="project-entry__tags" aria-label="Technologies used">
                {project.tags.map((tag) => (
                  <li key={tag} className="mono">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-entry__body">
              <h3 className="project-entry__title">{project.title}</h3>
              <p className="project-entry__summary">{project.summary}</p>

              {project.highlights?.length > 0 && (
                <ul className="project-entry__highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}

              {project.metrics?.length > 0 && (
                <dl className="project-entry__metrics">
                  {project.metrics.map((metric) => (
                    <div className="project-entry__metric" key={metric.label}>
                      <dt className="mono">{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="project-entry__links">
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    Code ↗
                  </a>
                )}
                {project.reportUrl && (
                  <a href={project.reportUrl} target="_blank" rel="noreferrer">
                    Report ↗
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
