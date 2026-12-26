(() => {
  const { services, ui, t } = window.GalaxyI18n;
  const keys = Object.keys(services);
  const requested = new URLSearchParams(window.location.search).get("service");
  const key = keys.includes(requested) ? requested : null;
  const content = document.getElementById("service-content");
  const related = document.getElementById("related-grid");
  const relatedTitle = document.getElementById("related-title");

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render() {
    content.replaceChildren();
    related.replaceChildren();
    const service = key ? services[key] : null;
    const intro = element("div", "service-intro");
    const eyebrow = element("div", "eyebrow");
    const rule = element("span", "section-rule");
    rule.setAttribute("aria-hidden", "true");
    eyebrow.append(rule, element("span", "", t(ui.service)));
    intro.append(eyebrow);
    intro.append(element("h1", "", t(service ? service.title : ui.missing)));
    intro.append(element("p", "", t(service ? service.description : ui.missingDescription)));
    content.append(intro);

    if (service) {
      const sections = element("div", "service-sections");
      sections.setAttribute("aria-label", t(ui.details));
      service.sections.forEach((section, index) => {
        const card = element("article", "service-detail");
        const image = element("img");
        image.src = section.image;
        image.alt = t(section.alt);
        image.width = 260;
        image.height = 260;
        if (index > 0) image.loading = "lazy";
        image.decoding = "async";
        const copy = element("div", "detail-copy");
        const number = element("span", "detail-number", String(index + 1).padStart(2, "0"));
        number.setAttribute("aria-hidden", "true");
        copy.append(number, element("h2", "", t(section.title)), element("p", "", t(section.description)));
        section.paragraphs.forEach((paragraph) => copy.append(element("p", "", t(paragraph))));
        card.append(image, copy);
        sections.append(card);
      });
      content.append(sections);
    }

    relatedTitle.textContent = t(service ? ui.related : ui.all);
    keys.filter((item) => item !== key).forEach((item) => {
      const entry = services[item];
      const link = element("a", "related-card");
      link.href = `service.html?service=${encodeURIComponent(item)}`;
      const image = element("img");
      image.src = entry.sections[0].image;
      image.alt = "";
      image.loading = "lazy";
      image.width = 320;
      image.height = 200;
      link.append(image, element("span", "", t(entry.title)));
      related.append(link);
    });
    document.title = `${t(service ? service.title : ui.missing)} | Galaxy Gym`;
  }

  document.addEventListener("galaxy:language", render);
  render();
})();
