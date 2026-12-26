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
      "فروعنا فين؟",
      "هتلاقي عناوين الفروع والخريطة في قسم «فروعنا» بالصفحة الرئيسية.",
      "Where are your branches?",
      "See “Our branches” on the home page for addresses and maps."
    ],
    [
      "رقم التليفون كام؟",
      "اتصال: 010 30479365 — واتساب: 010 30674439.",
      "What is the phone number?",
      "Calls: 010 30479365. WhatsApp: 010 30674439."
    ],
    [
      "مواعيد الجيم إيه؟",
      "للتفاصيل المؤكدة كلمنا على واتساب من الأيقونة تحت.",
      "What are the opening hours?",
      "Message us on WhatsApp (icon below) to confirm."
    ],
    [
      "في مواعيد للسيدات؟",
      "للتفاصيل المؤكدة كلمنا على واتساب من الأيقونة تحت.",
      "Are there women-only hours?",
      "Message us on WhatsApp (icon below) to confirm."
    ],
    [
      "ينفع أجرب قبل ما أشترك؟",
      "للتفاصيل المؤكدة كلمنا على واتساب من الأيقونة تحت.",
      "Can I try before joining?",
      "Message us on WhatsApp (icon below) to confirm."
    ],
    [
      "أقل سن للاشتراك كام؟",
      "للتفاصيل المؤكدة كلمنا على واتساب من الأيقونة تحت.",
      "What is the minimum age?",
      "Message us on WhatsApp (icon below) to confirm."
    ],
    [
      "أنا مبتدئ، أبدأ إزاي؟",
      "ابدأ بوزن خفيف، واطلب من المدرب يشرحلك الحركة.",
      "I’m a beginner. How do I start?",
      "Start light and ask a trainer to show you the movement."
    ],
    [
      "في تدريب شخصي؟",
      "أيوه، ناقش هدفك ومستواك مع المدرب عشان يحطلك خطة.",
      "Is there personal training?",
      "Yes. Discuss your goals and level with a trainer to build a plan."
    ],
    [
      "في إيه من الأجهزة؟",
      "أجهزة مقاومة، ودمبلز وباربلز، وأجهزة كارديو زي المشاية والعجلة.",
      "What equipment is there?",
      "Resistance machines, dumbbells, barbells and cardio such as treadmills and bikes."
    ],
    [
      "في حصص جماعية؟",
      "أيوه، تمارين جماعية بيقودها مدرب، وكمان كارديو.",
      "Are there group classes?",
      "Yes, trainer-led group classes, plus cardio."
    ],
    [
      "في رقص شرقي؟",
      "أيوه، ومعانا دينا أحمد مدربة الرقص الشرقي.",
      "Is there oriental dance?",
      "Yes, with instructor Dina Ahmed."
    ],
    [
      "في سبا أو ساونا؟",
      "في قسم سبا واسترخاء. اسأل الفريق عن الجلسات المتاحة.",
      "Is there a spa or sauna?",
      "There is a spa and relaxation section. Ask the team which sessions are available."
    ],
    [
      "في لوكرز ودش؟",
      "للتفاصيل المؤكدة كلمنا على واتساب من الأيقونة تحت.",
      "Are there lockers and showers?",
      "Message us on WhatsApp (icon below) to confirm."
    ],
    [
      "في ركنة عربيات؟",
      "للتفاصيل المؤكدة كلمنا على واتساب من الأيقونة تحت.",
      "Is parking available?",
      "Message us on WhatsApp (icon below) to confirm."
    ],
    [
      "في نظام غذائي أو أخصائي تغذية؟",
      "للتفاصيل المؤكدة كلمنا على واتساب من الأيقونة تحت.",
      "Do you offer nutrition plans?",
      "Message us on WhatsApp (icon below) to confirm."
    ],
    [
      "عندي إصابة أو مرض، أتمرن؟",
      "استشير دكتورك الأول، وبلّغ المدرب قبل التمرين.",
      "I have an injury or condition. Can I train?",
      "Check with your doctor first and tell your trainer before training."
    ],
    [
      "لو حسيت بألم أو دوخة؟",
      "وقف التمرين فوراً وبلّغ المدرب. لو الأعراض شديدة أو مستمرة اطلب مساعدة طبية.",
      "What if I feel pain or dizziness?",
      "Stop at once and tell a trainer. Get medical help if it is severe or persists."
    ],
    [
      "أجيب معايا إيه؟",
      "لبس رياضي مريح، وكوتشي، وفوطة، وزجاجة مية.",
      "What should I bring?",
      "Comfortable sportswear, trainers, a towel and water."
    ],
    [
      "إيه قواعد استخدام الأجهزة؟",
      "رجّع الأوزان مكانها، وسيب الممرات فاضية، واطلب مساعدة لو مش عارف الجهاز.",
      "What are the gym rules?",
      "Put weights back, keep walkways clear and ask for help with unfamiliar machines."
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
  // الصندوق بيفتح فوق الزر
  function place() {
    const r = trigger.getBoundingClientRect(),
      w = box.offsetWidth;
    const x = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 12));
    const space = r.top + window.scrollY - 18;
    box.style.maxHeight = `${space}px`;
    box.style.left = `${x + window.scrollX}px`;
    box.style.top = `${r.top + window.scrollY - box.offsetHeight - 10}px`;
  }
  function toggle(open) {
    box.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) {
      page = 0;
      render();
      place();
      box.scrollIntoView({ block: "nearest" });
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
      place();
    }
  });
  box.addEventListener("toggle", place, true);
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
