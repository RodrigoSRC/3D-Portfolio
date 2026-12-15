import pt from "./pt.js";
import en from "./en.js";
export const content = { pt, en };
export const resumeFiles = {
  pt: "/cv/RodrigoSimoes_CV_PTBR.pdf",
  en: "/cv/RodrigoSimoes_CV_EN.pdf",
};
export const getLocale = (path) => (/^\/en(?:\/|#|$)/.test(path) ? "en" : "pt");
export const getAlternatePath = (path, locale) =>
  /^\/(pt|en)(?=\/|#|$)/.test(path)
    ? path.replace(/^\/(pt|en)/, `/${locale}`)
    : `/${locale}`;
