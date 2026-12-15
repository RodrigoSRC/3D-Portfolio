/* eslint-disable react/prop-types */
import { resumeFiles } from "../content";
import { Arrow } from "./Chrome";
import ProjectCard from "./ProjectCard";
function Terminal({ copy }) {
  const values = [
    "Rodrigo Simões",
    copy.hero.role,
    ["TypeScript", "React", "Node.js"],
    copy.hero.focus,
    "Rio de Janeiro, BR",
  ];
  return (
    <div className="terminal">
      <div className="terminal-top">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>~/rodrigo / {copy.hero.terminal}</span>
        <span className="terminal-file">JSON</span>
      </div>
      <div className="terminal-content">
        <p className="terminal-command">
          <span aria-hidden="true">❯</span> cat {copy.hero.terminal}
        </p>
        <pre aria-label={copy.hero.terminal}>
          <code>
            <span className="code-punctuation">{"{\n"}</span>
            {copy.hero.profileKeys.map((key, index) => (
              <span className="code-line" key={key}>
                <span className="line-number" aria-hidden="true">
                  {index + 2}
                </span>
                {"  "}
                <span className="code-key">{JSON.stringify(key)}</span>
                {": "}
                <span className="code-value">
                  {JSON.stringify(values[index])}
                </span>
                {index < values.length - 1 ? "," : ""}
                {"\n"}
              </span>
            ))}
            <span className="code-punctuation">{"}"}</span>
          </code>
        </pre>
        <p className="terminal-prompt" aria-hidden="true">
          ❯ <span />
        </p>
      </div>
      <div className="terminal-status">
        <span>UTF-8</span>
        <span>JavaScript / TypeScript</span>
      </div>
    </div>
  );
}
function ResumeLinks({ copy, locale }) {
  return (
    <div className="resume-panel" id="resume">
      <div>
        <p className="eyebrow">README / CV</p>
        <h3>{copy.experience.resumeTitle}</h3>
        <p>{copy.experience.resumeText}</p>
      </div>
      <div className="resume-actions">
        <a className="button primary" href={resumeFiles[locale]} download>
          {copy.ui.download} · {locale.toUpperCase()}
          <Arrow diagonal />
        </a>
        <div className="resume-alternates">
          <a href={resumeFiles.pt} download lang="pt-BR">
            Português <span>PDF</span>
          </a>
          <a href={resumeFiles.en} download lang="en">
            English <span>PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
export default function Home({ copy, locale }) {
  const whatsapp = `https://wa.me/5521990312932?text=${encodeURIComponent(copy.contact.message)}`;
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">
            <span className="status-dot" aria-hidden="true" />
            {copy.hero.kicker}
          </p>
          <h1 id="hero-title">
            {copy.hero.title[0]}
            <br />
            <span>{copy.hero.title[1]}</span>
          </h1>
          <p className="hero-intro">{copy.hero.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#cases">
              {copy.hero.recruiter}
              <Arrow />
            </a>
            <a className="button secondary" href="#services">
              {copy.hero.client}
              <Arrow diagonal />
            </a>
          </div>
          <div className="hero-meta">
            <a className="hero-cv" href={resumeFiles[locale]} download>
              {copy.ui.download} · {locale.toUpperCase()} <Arrow diagonal />
            </a>
            <span>{copy.hero.availability}</span>
            <span>{copy.hero.location}</span>
          </div>
        </div>
        <Terminal copy={copy} />
        <div className="hero-bottom">
          <span>{copy.hero.proof}</span>
          <div>
            <span>Gipyware</span>
            <span>LQ Desenvolvimento</span>
            <span>Freelance</span>
          </div>
          <a href="#cases" aria-label={copy.hero.scroll}>
            ↓
          </a>
        </div>
      </section>
      <section
        className="section container"
        id="cases"
        aria-labelledby="cases-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">{copy.caseSection.label}</p>
            <h2 id="cases-title">{copy.caseSection.title}</h2>
          </div>
          <p>{copy.caseSection.intro}</p>
        </div>
        <div className="project-grid">
          {copy.cases.slice(0, 4).map((study, index) => (
            <ProjectCard
              key={study.slug}
              study={study}
              copy={copy}
              locale={locale}
              index={index}
            />
          ))}
        </div>
        <div className="additional-cases">
          <div className="challenges-heading">
            <div>
              <h3>{copy.caseSection.additionalTitle}</h3>
            </div>
            <p>{copy.caseSection.additionalIntro}</p>
          </div>
          <div className="project-grid additional-grid">
            {copy.cases.slice(4).map((study, index) => (
              <ProjectCard
                key={study.slug}
                study={study}
                copy={copy}
                locale={locale}
                index={index + 4}
                compact
              />
            ))}
          </div>
        </div>
        <div className="challenges-heading">
          <div>
            <p className="eyebrow">{copy.challenges.label}</p>
            <h3>{copy.challenges.title}</h3>
          </div>
          <p>{copy.challenges.intro}</p>
        </div>
        <div className="challenge-grid">
          {copy.challenges.items.map((item) => (
            <article className="challenge" key={item.name}>
              <div className="challenge-top">
                <span className="code-icon" aria-hidden="true">
                  &lt;/&gt;
                </span>
                <span>{item.type}</span>
              </div>
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              <ul className="tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a
                className="text-link"
                href={item.url}
                target="_blank"
                rel="noreferrer"
              >
                {copy.ui.code}
                <Arrow diagonal />
                <span className="sr-only">({copy.ui.newTab})</span>
              </a>
            </article>
          ))}
        </div>
      </section>
      <section
        className="experience-section"
        id="experience"
        aria-labelledby="experience-title"
      >
        <div className="container section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{copy.experience.label}</p>
              <h2 id="experience-title">{copy.experience.title}</h2>
            </div>
            <p>{copy.experience.intro}</p>
          </div>
          <div className="experience-layout">
            <div className="timeline">
              {copy.experience.items.map((item) => (
                <article className="experience-item" key={item.company}>
                  <div className="experience-marker" aria-hidden="true" />
                  <p className="experience-date">{item.date}</p>
                  <h3>{item.company}</h3>
                  <p className="experience-role">{item.role}</p>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <aside className="education">
              <p className="eyebrow">{copy.experience.education}</p>
              <div>
                <h3>{copy.experience.degree}</h3>
                <p>{copy.experience.degreeStatus}</p>
              </div>
              <div>
                <h3>{copy.experience.course}</h3>
                <p>{copy.experience.courseDate}</p>
              </div>
              <p className="education-note">JavaScript · TypeScript · Python</p>
            </aside>
          </div>
          <ResumeLinks copy={copy} locale={locale} />
          <div className="skills-heading">
            <h3>{copy.experience.skillsTitle}</h3>
          </div>
          <div className="skills-grid">
            {copy.experience.skills.map((group) => (
              <div key={group.title}>
                <h4>{group.title}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className="section container"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">{copy.services.label}</p>
            <h2 id="services-title">{copy.services.title}</h2>
          </div>
          <p>{copy.services.intro}</p>
        </div>
        <div className="services-grid">
          {copy.services.items.map((service) => (
            <article className="service" key={service.number}>
              <span className="service-number" aria-hidden="true">
                /{service.number}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <p className="service-deliverables">{service.deliverables}</p>
            </article>
          ))}
        </div>
        <div className="process">
          <h3>{copy.services.processTitle}</h3>
          <ol>
            {copy.services.process.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="client-proof">
          <blockquote>
            <span aria-hidden="true">“</span>
            <p>{copy.services.quote}</p>
            <footer>
              <strong>{copy.services.author}</strong>
              <span>{copy.services.attribution}</span>
            </footer>
          </blockquote>
          <a
            className="button secondary"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            {copy.services.cta}
            <Arrow diagonal />
            <span className="sr-only">({copy.ui.newTab})</span>
          </a>
        </div>
      </section>
      <section
        className="contact-section"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="container contact-inner">
          <p className="eyebrow">{copy.contact.label}</p>
          <h2 id="contact-title">{copy.contact.title}</h2>
          <p>{copy.contact.intro}</p>
          <a
            className="contact-email"
            href="mailto:rodrigosimoesdev@hotmail.com"
          >
            rodrigosimoesdev@hotmail.com
            <Arrow diagonal />
          </a>
          <div className="contact-actions">
            <a
              className="button primary"
              href="mailto:rodrigosimoesdev@hotmail.com"
            >
              {copy.contact.email}
              <Arrow diagonal />
            </a>
            <a
              className="button secondary"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              {copy.contact.whatsapp}
              <Arrow diagonal />
              <span className="sr-only">({copy.ui.newTab})</span>
            </a>
            <a
              className="text-link"
              href="https://github.com/RodrigoSRC"
              target="_blank"
              rel="noreferrer"
            >
              {copy.contact.github}
              <Arrow diagonal />
              <span className="sr-only">({copy.ui.newTab})</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
