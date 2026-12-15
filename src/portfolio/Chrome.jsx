/* eslint-disable react/prop-types */
import { useState } from "react";
import { Link } from "react-router-dom";
import { resumeFiles } from "../content";
export function Arrow({ diagonal = false }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Header({ copy, locale, alternatePath, alternateLocale }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          className="brand"
          to={`/${locale}#main`}
          onClick={() => setOpen(false)}
          aria-label="Rodrigo Simões"
        >
          <span aria-hidden="true">&gt;_</span> rodrigo.simões
        </Link>
        <nav
          className="desktop-nav"
          aria-label={
            locale === "pt" ? "Navegação principal" : "Main navigation"
          }
        >
          {Object.entries(copy.nav).map(([id, text]) => (
            <Link key={id} to={`/${locale}#${id}`}>
              {text}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={copy.ui.language}>
            <span lang={locale} aria-current="true">
              {locale.toUpperCase()}
            </span>
            <span aria-hidden="true">/</span>
            <Link
              lang={alternateLocale}
              to={alternatePath}
              onClick={() => setOpen(false)}
              aria-label={copy.ui.alternateName}
            >
              {alternateLocale.toUpperCase()}
            </Link>
          </div>
          <a className="header-resume" href={resumeFiles[locale]} download>
            {copy.ui.pdf}
            <Arrow diagonal />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {copy.ui.menu}
            <span aria-hidden="true">{open ? "−" : "+"}</span>
          </button>
        </div>
      </div>
      <nav
        className="mobile-nav container"
        id="mobile-nav"
        hidden={!open}
        aria-label={copy.ui.menu}
      >
        {Object.entries(copy.nav).map(([id, text]) => (
          <Link key={id} to={`/${locale}#${id}`} onClick={() => setOpen(false)}>
            {text}
            <Arrow />
          </Link>
        ))}
        <a href={resumeFiles[locale]} download>
          {copy.ui.download}
          <Arrow diagonal />
        </a>
      </nav>
    </header>
  );
}
export function Footer({ copy, locale }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="brand" to={`/${locale}#main`}>
          <span aria-hidden="true">&gt;_</span> rodrigo.simões
        </Link>
        <p>{copy.contact.footerNote}</p>
        <p>© {new Date().getFullYear()} Rodrigo Simões</p>
      </div>
    </footer>
  );
}
