import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  content,
  getAlternatePath,
  getLocale,
  resumeFiles,
} from "../src/content/index.js";

test("locale URLs preserve case and section when changing language", () => {
  assert.equal(getLocale("/en/cases/resumable-registration"), "en");
  assert.equal(getLocale("/pt"), "pt");
  assert.equal(getLocale("/english"), "pt");
  assert.equal(
    getAlternatePath("/pt/cases/resumable-registration#approach", "en"),
    "/en/cases/resumable-registration#approach",
  );
  assert.equal(getAlternatePath("/en#services", "pt"), "/pt#services");
  assert.equal(getAlternatePath("/", "en"), "/en");
});

test("both languages contain the same content fields and case routes", () => {
  function shape(value) {
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === "object")
      return Object.fromEntries(
        Object.entries(value).map(([key, child]) => [key, shape(child)]),
      );
    assert.equal(typeof value, "string");
    assert.ok(value.trim().length);
    return typeof value;
  }
  assert.deepEqual(shape(content.pt), shape(content.en));
  assert.deepEqual(
    content.pt.cases.map((item) => item.slug),
    content.en.cases.map((item) => item.slug),
  );
  assert.ok(!JSON.stringify(content).includes("Barber"));
});

test("curriculum downloads point to the supplied PDF files", () => {
  for (const locale of ["pt", "en"]) {
    const file = readFileSync(
      new URL(`../public${resumeFiles[locale]}`, import.meta.url),
    );
    assert.equal(file.subarray(0, 4).toString(), "%PDF");
    assert.ok(file.length > 1000);
  }
});

test("six draft cases have unique routes and no employer attribution in case copy", () => {
  for (const locale of ["pt", "en"]) {
    assert.equal(content[locale].cases.length, 6);
    const slugs = content[locale].cases.map((item) => item.slug);
    assert.equal(new Set(slugs).size, 6);
    for (const study of content[locale].cases) {
      assert.ok(!/gipyware/i.test(JSON.stringify(study)));
      if (study.visual !== "website") assert.equal(study.url, undefined);
    }
  }
});

test("technical challenges include all six repositories in both languages", () => {
  const repositories = {
    BeTalent: "TesteBeTalent",
    Vituax: "TestTecVix",
    Devnology: "TesteTraineeCrawler",
    Gipyware: "fullstack-engineer-test",
    AeroScan: "testeAeroScan",
    Cercle: "test-devjr-fullstack-cercle",
  };
  for (const locale of ["pt", "en"]) {
    const items = content[locale].challenges.items;
    assert.deepEqual(
      items.map((item) => item.name).sort(),
      Object.keys(repositories).sort(),
    );
    assert.equal(new Set(items.map((item) => item.url)).size, 6);
    for (const item of items) {
      const url = new URL(item.url);
      assert.equal(url.origin, "https://github.com");
      assert.equal(
        url.pathname.split("/").slice(0, 3).join("/"),
        `/RodrigoSRC/${repositories[item.name]}`,
      );
    }
    assert.ok(
      items
        .find((item) => item.name === "Cercle")
        .url.endsWith("/tree/feat/resale-cancel-order-item"),
    );
  }
});
