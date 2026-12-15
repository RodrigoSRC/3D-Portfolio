/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { Arrow } from "./Chrome";
import ProjectVisual from "./ProjectVisual";
export default function CaseStudy({ copy, study, locale }) {
  return (
    <article className="case-study container">
      <Link className="text-link back-link" to={`/${locale}#cases`}>
        <span aria-hidden="true">←</span>
        {copy.ui.back}
      </Link>
      <header className="case-intro">
        <p className="eyebrow">{study.category}</p>
        <h1>{study.title}</h1>
        <p>{study.summary}</p>
        <ul className="tags">
          {study.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>
      <ProjectVisual study={study} copy={copy} />
      <div className="case-body">
        {[
          { key: "context", title: copy.ui.context, body: study.context },
          {
            key: "contribution",
            title: copy.ui.contribution,
            body: study.contribution,
          },
          { key: "approach", title: copy.ui.decisions, body: study.decisions },
          { key: "evidence", title: copy.ui.evidence, body: study.evidence },
        ].map((section, index) => (
          <section id={section.key} key={section.key}>
            <p className="eyebrow">0{index + 1} /</p>
            <h2>{section.title}</h2>
            {Array.isArray(section.body) ? (
              <ul>
                {section.body.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>{section.body}</p>
            )}
          </section>
        ))}
      </div>
      {study.url ? (
        <a
          className="button primary"
          href={study.url}
          target="_blank"
          rel="noreferrer"
        >
          {copy.ui.visit}
          <Arrow diagonal />
          <span className="sr-only">({copy.ui.newTab})</span>
        </a>
      ) : (
        <p className="confidentiality">
          <span aria-hidden="true">[ i ]</span>
          {copy.ui.confidentiality}
        </p>
      )}
      <div className="case-end">
        <Link className="text-link" to={`/${locale}#cases`}>
          {copy.ui.back}
          <Arrow />
        </Link>
        <Link className="text-link" to={`/${locale}#contact`}>
          {copy.nav.contact}
          <Arrow diagonal />
        </Link>
      </div>
    </article>
  );
}
