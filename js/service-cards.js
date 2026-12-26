(() => {
  const services = new Set(["equipment", "health", "trainers", "spa", "activities", "safety"]);
  document.querySelectorAll(".feature-link[data-service]").forEach((link) => {
    const service = link.dataset.service;
    if (services.has(service)) {
      link.href = `service.html?service=${encodeURIComponent(service)}`;
    }
  });
})();

(() => {
  const trigger = document.querySelector('.hero-actions a[href*="wa.me"]');
  if (!trigger) return;
  const wa = trigger.href;
  // [سؤال, إجابة, question, answer] — زود أو عدّل من هنا
  const faq = [
    [
      "أسعار الاشتراك كام؟",
      "3 شهور 1,800 جنيه، و6 شهور 3,000 جنيه، والسنة 5,000 جنيه.",
      "What are the prices?",
      "3 months 1,800 EGP, 6 months 3,000 EGP, 1 year 5,000 EGP."
    ],
    ["مكان الجيم فين؟", "حدائق أكتوبر، مدينة 6 أكتوبر.", "Where is the gym?", "October Gardens, 6th of October City."],
    [
      "أشترك إزاي؟",
      "اضغط «اشترك الآن» تحت أي باقة، واملأ البيانات، وأرفق إيصال التحويل في واتساب.",
      "How do I join?",
      "Press “Join now” on a plan, fill in the form and attach the transfer receipt on WhatsApp."
    ],
    [
      "الباقات فيها متابعة؟",
      "باقة الـ3 شهور فيها جميع المميزات ومتابعة مجانية.",
      "Is follow-up included?",
      "The 3-month plan includes all benefits and free follow-up."
    ],
    [
      "أنهي باقة الأكثر طلباً؟",
      "باقة الـ6 شهور، وعليها خصم مميز.",
      "Which plan is most popular?",
      "The 6-month plan, with a special discount."
    ],
    [
      "رقم التليفون كام؟",
      "اتصال: 010 30479365 — واتساب: 010 30674439.",
      "What is the phone number?",
      "Calls: 010 30479365. WhatsApp: 010 30674439."
    ]
  ];
  const PER_PAGE = 3,
    pages = Math.ceil(faq.length / PER_PAGE);
  let page = 0;
  const box = document.createElement("div");
  box.className = "contact-box";
  box.id = "contact-box";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  document.body.append(box);
  trigger.setAttribute("aria-controls", box.id);
  trigger.setAttribute("aria-expanded", "false");

  function render() {
    const en = document.documentElement.lang === "en";
    box.dir = en ? "ltr" : "rtl";
    box.setAttribute("aria-label", en ? "Contact us" : "تواصل معنا");
    const items = faq
      .slice(page * PER_PAGE, (page + 1) * PER_PAGE)
      .map((q) => `<details name="faq"><summary>${q[en ? 2 : 0]}</summary><p>${q[en ? 3 : 1]}</p></details>`)
      .join("");
    // في العربي السهم الشمال = التالي
    const left = en ? -1 : 1;
    const off = (step) => (page + step < 0 || page + step >= pages ? "disabled" : "");
    const arrow = (step, icon) =>
      `<button type="button" data-step="${step}" ${off(step)} aria-label="${step > 0 ? (en ? "Next" : "التالي") : en ? "Previous" : "السابق"}">${icon}</button>`;
    box.innerHTML =
      items +
      (faq.length > PER_PAGE
        ? `<div class="contact-pager">${arrow(left, "‹")}<span>${page + 1} / ${pages}</span>${arrow(-left, "›")}</div>`
        : "") +
      `<div class="contact-foot"><i></i><span>${en ? "Contact us for more details" : "تواصل معنا للمزيد من التفاصيل"}</span><a href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.5z"/><path fill="currentColor" stroke="none" d="M8.5 7.5c.4-.3 1.2-.4 1.4.1l.8 1.9-.7 1c.8 1.6 2 2.8 3.600 3.500l.9-1 1.900.9c.1 1.4-1 2.200-2.200 2.100-3-.3-6.400-3.700-6.600-6.300 0-.900.400-1.700.900-2.200z"/></svg></a></div>`;
  }
  function place() {
    const r = trigger.getBoundingClientRect(),
      w = box.offsetWidth;
    const x = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 12));
    box.style.left = `${x + window.scrollX}px`;
    box.style.top = `${r.bottom + window.scrollY + 10}px`;
  }
  function toggle(open) {
    box.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) {
      page = 0;
      render();
      place();
      box.querySelector("summary").focus({ preventScroll: true });
    }
  }
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    toggle(box.hidden);
  });
  box.addEventListener("click", (e) => {
    e.stopPropagation();
    const button = e.target.closest("[data-step]");
    if (button) {
      page += Number(button.dataset.step);
      render();
    }
  });
  document.addEventListener("click", (e) => {
    if (!box.hidden && !trigger.contains(e.target)) toggle(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !box.hidden) {
      toggle(false);
      trigger.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (!box.hidden) place();
  });
  new MutationObserver(() => {
    if (!box.hidden) {
      render();
      place();
    }
  }).observe(document.documentElement, { attributeFilter: ["lang"] });
})();
