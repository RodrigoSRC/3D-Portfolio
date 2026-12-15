import { useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { content, getLocale, getAlternatePath } from "./content";
import { Header, Footer } from "./portfolio/Chrome";
import Home from "./portfolio/Home";
import CaseStudy from "./portfolio/CaseStudy";

export default function App() {
  const location = useLocation();
  const locale = getLocale(location.pathname);
  const copy = content[locale];
  const match = location.pathname.match(/^\/(?:pt|en)\/cases\/([^/]+)\/?$/);
  const study = match && copy.cases.find((item) => item.slug === match[1]);
  const isHome = /^\/(pt|en)\/?$/.test(location.pathname);
  const alternateLocale = locale === "pt" ? "en" : "pt";
  useEffect(() => {
    const title = study ? `${study.title} · Rodrigo Simões` : copy.meta.title;
    const description = study ? study.summary : copy.meta.description;
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
    document.title = title;
    ['meta[name="description"]', 'meta[property="og:description"]'].forEach(
      (selector) =>
        document.querySelector(selector)?.setAttribute("content", description),
    );
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute("content", locale === "pt" ? "pt_BR" : "en_US");
    const canonical = new URL(location.pathname, window.location.origin).href;
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonical);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", canonical);
    ["pt", "en"].forEach((language) =>
      document
        .querySelector(`link[hreflang="${language}"]`)
        ?.setAttribute(
          "href",
          new URL(
            getAlternatePath(location.pathname, language),
            window.location.origin,
          ).href,
        ),
    );
  }, [copy, locale, location.pathname, study]);
  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  if (location.pathname === "/") return <Navigate to="/pt" replace />;
  return (
    <>
      <a className="skip-link" href="#main">
        {copy.ui.skip}
      </a>
      <Header
        copy={copy}
        locale={locale}
        alternateLocale={alternateLocale}
        alternatePath={getAlternatePath(
          location.pathname + location.hash,
          alternateLocale,
        )}
      />
      <main id="main" tabIndex={-1}>
        {isHome ? (
          <Home copy={copy} locale={locale} />
        ) : study ? (
          <CaseStudy study={study} copy={copy} locale={locale} />
        ) : (
          <section className="container not-found">
            <p className="eyebrow">404</p>
            <h1>{copy.ui.notFound}</h1>
            <p>{copy.ui.notFoundText}</p>
            <Link className="button primary" to={`/${locale}`}>
              {copy.ui.home}
            </Link>
          </section>
        )}
      </main>
      <Footer copy={copy} locale={locale} />
    </>
  );
}
