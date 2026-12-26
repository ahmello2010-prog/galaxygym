(() => {
  const services = new Set(["equipment", "health", "trainers", "spa", "activities", "safety"]);
  document.querySelectorAll(".feature-link[data-service]").forEach((link) => {
    const service = link.dataset.service;
    if (services.has(service)) {
      link.href = `service.html?service=${encodeURIComponent(service)}`;
    }
  });
})();
