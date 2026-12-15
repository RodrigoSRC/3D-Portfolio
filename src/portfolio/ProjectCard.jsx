/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { Arrow } from "./Chrome";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({
  study,
  copy,
  locale,
  index,
  compact = false,
}) {
  const path = `/${locale}/cases/${study.slug}`;
  return (
    <article className={`project-card${compact ? " compact" : ""}`}>
      {!compact && (
        <Link
          className="project-image-link"
          to={path}
          aria-label={`${copy.ui.readCase}: ${study.title}`}
        >
          <ProjectVisual study={study} copy={copy} />
        </Link>
      )}
      <div className="project-copy">
        <p className="project-category">
          <span className="project-index">0{index + 1}</span>
          {study.category}
        </p>
        <h3>
          <Link to={path}>{study.title}</Link>
        </h3>
        <p className="project-summary">{study.summary}</p>
        <ul className="tags">
          {study.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Link className="text-link" to={path}>
          {copy.ui.readCase}
          <Arrow />
        </Link>
      </div>
    </article>
  );
}
