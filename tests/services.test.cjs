const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "js/service-translations.js"), "utf8");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");

function createTranslations(saved) {
  const storage = new Map(saved ? [["galaxy-gym-language", saved]] : []);
  const document = {
    documentElement: {},
    querySelectorAll: () => [],
    addEventListener() {},
    dispatchEvent() {}
  };
  const window = { addEventListener() {} };
  const localStorage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value)
  };
  class CustomEvent { constructor(name, options) { this.type = name; this.detail = options.detail; } }
  vm.runInNewContext(source, { window, document, localStorage, CustomEvent });
  return { api: window.GalaxyI18n, document, storage };
}

test("all six home links have three bilingual sections and local JPEGs", () => {
  const { api } = createTranslations();
  const keys = ["equipment", "health", "trainers", "spa", "activities", "safety"];
  assert.deepEqual(Object.keys(api.services), keys);
  const images = new Set();
  for (const key of keys) {
    assert.ok(home.includes(`href="service.html?service=${key}"`));
    const service = api.services[key];
    assert.equal(service.sections.length, 3);
    for (const value of [service.title, service.description]) {
      assert.ok(value.ar && value.en);
    }
    for (const section of service.sections) {
      for (const value of [section.title, section.description, section.alt]) {
        assert.ok(value.ar && value.en);
      }
      assert.equal(section.paragraphs.length, 3);
      for (const paragraph of section.paragraphs) {
        assert.ok(paragraph.ar && paragraph.en);
      }
      assert.ok(/^img\/service-[\w-]+\.jpg$/.test(section.image));
      const bytes = fs.readFileSync(path.join(root, section.image));
      assert.equal(bytes[0], 0xff);
      assert.equal(bytes[1], 0xd8);
      images.add(section.image);
    }
  }
  assert.equal(images.size, 18);
});

test("home footer credits Ahmed|Web with the requested link", () => {
  assert.match(home, /class="developer-credit"[\s\S]*?href="https:\/\/ahmello-web\.vercel\.app\/"[\s\S]*?>Ahmed\|Web<\/a>/);
});

test("language changes direction and persists the selected language", () => {
  const { api, document, storage } = createTranslations("en");
  assert.equal(document.documentElement.lang, "en");
  assert.equal(document.documentElement.dir, "ltr");
  api.setLanguage("ar");
  assert.equal(document.documentElement.lang, "ar");
  assert.equal(document.documentElement.dir, "rtl");
  assert.equal(storage.get("galaxy-gym-language"), "ar");
  assert.equal(api.t(api.services.equipment.title), "أحدث الأجهزة");
});
