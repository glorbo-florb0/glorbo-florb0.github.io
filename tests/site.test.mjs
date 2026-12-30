import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../public/", import.meta.url);
const read = (name) => readFileSync(new URL(name, root), "utf8");
const pages = ["index.html", "404.html"];

test("local files referenced by pages and styles exist", () => {
  for (const file of [...pages, "styles.css"]) {
    for (const [, path] of read(file).matchAll(/(?:href="|src="|url\()\/([^")#?]+)/g)) {
      assert.ok(existsSync(new URL(path, root)), `${file}: missing /${path}`);
    }
  }
});

test("in-page links point to an existing section", () => {
  const html = read("index.html");
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${id}"`), `no element with id="${id}"`);
  }
});

test("no inline scripts, styles or handlers (the CSP would block them)", () => {
  for (const file of pages) {
    const html = read(file);
    assert.doesNotMatch(html, /<script(?![^>]*\ssrc=)/i, file);
    assert.doesNotMatch(html, /<style|\sstyle=|\son[a-z]+=/i, file);
  }
});

test("security headers are configured", () => {
  const headers = read("_headers");
  for (const name of ["Content-Security-Policy", "X-Content-Type-Options", "Strict-Transport-Security"]) {
    assert.ok(headers.includes(name), `missing ${name}`);
  }
});

test("page carries the right name and address", () => {
  const html = read("index.html");
  assert.ok(html.includes("<title>Ram Shrestha |"));
  assert.ok(html.includes('rel="canonical" href="https://ramshrestha935.com.np/"'));
});
