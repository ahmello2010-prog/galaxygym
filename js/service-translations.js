(() => {
  const pair = (ar, en) => ({ ar, en });
  const section = (title, description, image, alt) => ({ title, description, image: `img/${image}.jpg`, alt });
  const services = {
    equipment: {
      title: pair("أحدث الأجهزة", "Latest equipment"),
      description: pair("مساحات تدريب مجهزة بمعدات القوة والأوزان الحرة وأجهزة الكارديو لتنوع تمارينك.", "A training space with strength machines, free weights and cardio equipment for a varied workout."),
      sections: [
        section(pair("معدات القوة", "Strength machines"), pair("تساعدك أجهزة المقاومة على تدريب مجموعات عضلية مختلفة بحركة مستقرة. اضبط المقعد والمقابض بما يناسبك قبل البدء.", "Resistance machines support training for different muscle groups with a controlled movement. Adjust the seat and handles to fit before starting."), "service-equipment", pair("أجهزة تدريب متنوعة داخل صالة الجيم", "Various training machines inside a gym")),
        section(pair("الأوزان الحرة", "Free weights"), pair("تتيح الدمبلز والباربلز خيارات متعددة لتمارين القوة. اختر وزنًا مناسبًا وركز على التحكم في كل حركة.", "Dumbbells and barbells offer a range of strength exercises. Choose a suitable weight and focus on controlling each movement."), "service-equipment-weights", pair("بار وأقراص أوزان في صالة التدريب", "A barbell and weight plates in a training gym")),
        section(pair("أجهزة الكارديو", "Cardio equipment"), pair("استخدم جهاز المشي وغيره من أجهزة الكارديو لتنويع نشاطك الهوائي. ابدأ بوتيرة مريحة وزدها تدريجيًا حسب قدرتك.", "Use the treadmill and other cardio equipment to vary your aerobic activity. Start at a comfortable pace and build gradually."), "service-equipment-cardio", pair("متدربة تستخدم جهاز المشي", "A gym member using a treadmill"))
      ]
    },
    health: {
      title: pair("متابعة صحية", "Health follow-up"),
      description: pair("متابعة لنشاطك وتقدمك مع توجيه عملي يساعدك على التدريب بوتيرة تناسبك.", "Track your activity and progress with practical guidance for training at a pace that suits you."),
      sections: [
        section(pair("متابعة النشاط", "Activity tracking"), pair("راقب مدة نشاطك ووتيرته خلال التمرين لتتعرف على نمط تدريبك. يمكن أن تساعدك الساعة الرياضية في تسجيل هذه المعلومات.", "Notice the duration and pace of your activity during a session. A fitness watch can help you record these details."), "service-health", pair("متابعة ساعة رياضية أثناء النشاط", "Checking a fitness watch during activity")),
        section(pair("مراجعة التقدم", "Progress reviews"), pair("راجع سجل تمارينك بانتظام لملاحظة ما تحسن وما يحتاج إلى وقت إضافي. استخدم أهدافًا تدريجية يمكن متابعتها.", "Review your training notes regularly to see what has improved and what needs more time. Set gradual, trackable goals."), "service-health-progress", pair("مدربة تراجع خطة تدريب على لوحة", "A coach reviewing a training plan on a whiteboard")),
        section(pair("التوجيه أثناء التدريب", "Guidance during training"), pair("اطلب من المدرب توضيح طريقة الحركة والراحة بين الجولات. أخبره إذا شعرت بألم أو دوار وتوقف عن التمرين عند الحاجة.", "Ask a trainer about movement technique and rest between sets. Tell them if you feel pain or dizziness and stop exercising when needed."), "service-health-guidance", pair("مدرب يساعد متدربة أثناء التمرين", "A trainer helping a member during a workout"))
      ]
    },
    trainers: {
      title: pair("مدربين محترفين", "Professional trainers"),
      description: pair("توجيه فردي يساعدك على تنظيم التدريب وتحسين أسلوب الحركة والاستعداد لكل حصة.", "Individual coaching to help you structure training, refine movement and prepare for each session."),
      sections: [
        section(pair("التدريب الشخصي", "Personal training"), pair("ناقش أهدافك وخبرتك مع المدرب لوضع خطة تدريب تناسب وقتك ومستواك. تتغير الخطة مع تقدمك واحتياجاتك.", "Discuss your goals and experience with a trainer to shape a plan around your schedule and level. The plan can evolve as your needs change."), "service-trainers", pair("مدرب يوجه متدربًا على جهاز رياضي", "A trainer guiding a member on a gym machine")),
        section(pair("تحسين الأداء", "Improving technique"), pair("يراقب المدرب طريقة تنفيذ التمرين ويقدم ملاحظات عن الوضعية والتحكم. يساعد التدرج في الحمل على بناء مهارة الحركة بثبات.", "A trainer observes your exercise technique and offers feedback on position and control. Gradual changes in load help you practice movements consistently."), "service-trainers-performance", pair("مدرب يتابع تمرينًا أرضيًا", "A trainer observing a floor exercise")),
        section(pair("الإحماء والاستعداد", "Warm-up and preparation"), pair("ابدأ بحركات خفيفة تناسب التمرين القادم. يمكن للمدرب اقتراح إحماء تدريجي يساعدك على الاستعداد للحصة.", "Begin with light movements suited to the session ahead. A trainer can suggest a gradual warm-up to help you prepare."), "service-trainers-warmup", pair("متدربان يجهزان نفسيهما قبل التمرين", "Two gym members warming up before training"))
      ]
    },
    spa: {
      title: pair("سبا واسترخاء", "Spa & relaxation"),
      description: pair("وقت للهدوء والراحة بعد التمرين ضمن أجواء تساعدك على الاسترخاء.", "A calm space to slow down and enjoy some rest after training."),
      sections: [
        section(pair("أجواء السبا", "Spa surroundings"), pair("تمنحك الأجواء الهادئة والإضاءة الدافئة فرصة للاسترخاء بعد النشاط البدني. خذ وقتك وانتقل بهدوء من التمرين إلى الراحة.", "Warm lighting and calm surroundings offer a chance to relax after activity. Take your time transitioning from exercise to rest."), "service-spa", pair("غرفة ساونا خشبية بإضاءة دافئة", "A warmly lit wooden sauna interior")),
        section(pair("جلسات الاسترخاء", "Relaxation sessions"), pair("تساعد جلسات الاسترخاء على تخصيص وقت للهدوء وتخفيف التوتر اليومي. اسأل فريق المكان عن الجلسات المتاحة وما يناسب تفضيلاتك.", "Relaxation sessions offer dedicated time to unwind from everyday tension. Ask the team about available sessions and what suits your preferences."), "service-spa-relaxation", pair("جلسة استرخاء في غرفة سبا", "A relaxation treatment in a spa room")),
        section(pair("الراحة بعد التمرين", "Post-workout rest"), pair("امنح نفسك وقتًا للراحة وشرب الماء بعد التمرين. اجعل الاسترخاء جزءًا مريحًا من روتينك اليومي.", "Make time to rest and drink water after your workout. Let relaxation be a comfortable part of your routine."), "service-spa-rest", pair("مناشف وأدوات هادئة في غرفة سبا", "Towels and spa accessories in a tranquil room"))
      ]
    },
    activities: {
      title: pair("أنشطة متنوعة", "Varied activities"),
      description: pair("نوّع روتينك بين الحصص الجماعية والكارديو والرقص الشرقي.", "Bring variety to your routine with group workouts, cardio and oriental dance."),
      sections: [
        section(pair("التمارين الجماعية", "Group workouts"), pair("تدرب مع المجموعة في حصة يقودها مدرب. تجمع الحصص بين الحركة والتفاعل وتتيح لك المشاركة بوتيرة تناسبك.", "Join a trainer-led group session. Classes combine movement and interaction, with room to work at your own pace."), "service-activities", pair("مجموعة تتمرن معًا في حصة لياقة", "A group exercising together in a fitness class")),
        section(pair("الكارديو", "Cardio"), pair("جرّب التمارين الهوائية على أجهزة مثل الدراجة الثابتة. بدّل بين فترات النشاط والراحة بما يلائم مستوى لياقتك.", "Try aerobic exercise on equipment such as a stationary bike. Alternate activity and rest in a way that suits your fitness level."), "service-activities-cardio", pair("متدرب يستخدم دراجة ثابتة", "A gym member riding a stationary exercise bike")),
        section(pair("الرقص الشرقي", "Oriental dance"), pair("استكشف الإيقاع والتنسيق من خلال حركات الرقص الشرقي. ابدأ بالخطوات الأساسية وركز على الحركة المريحة والتدرج.", "Explore rhythm and coordination through oriental dance movements. Start with basic steps and focus on comfortable, gradual practice."), "service-activities-dance", pair("راقصة تؤدي رقصة شرقية في الاستوديو", "An oriental dancer performing in a studio"))
      ]
    },
    safety: {
      title: pair("بيئة آمنة", "Safe environment"),
      description: pair("مساحة منظمة تشجع على الاستخدام المناسب للمعدات واحترام مساحة الآخرين.", "An organized space that encourages proper equipment use and respect for others’ training areas."),
      sections: [
        section(pair("تنظيم المساحة", "An organized space"), pair("اترك الممرات ومساحات الحركة خالية لتسهيل التنقل. انتبه لمن حولك قبل بدء التمرين أو تغيير مكانك.", "Keep walkways and movement areas clear so everyone can move around. Check your surroundings before starting an exercise or changing position."), "service-safety", pair("مساحة جيم واسعة ومنظمة", "A spacious, organized gym interior")),
        section(pair("ترتيب المعدات", "Equipment storage"), pair("أعد الأوزان والأدوات إلى أماكنها بعد الاستخدام. يساعد ترتيب المعدات على إبقاء الأرضية خالية ويسهل على الآخرين العثور عليها.", "Return weights and tools to their storage areas after use. Keeping equipment organized leaves the floor clear and helps others find what they need."), "service-safety-equipment", pair("دمبلز مرتبة على حامل", "Dumbbells neatly arranged on a rack")),
        section(pair("الاستخدام المناسب", "Using equipment properly"), pair("تعرف على طريقة استخدام الجهاز قبل تشغيله واطلب المساعدة عند الحاجة. اترك مساحة كافية حولك أثناء الحركة.", "Learn how to use a machine before starting and ask for help when needed. Leave enough space around you while moving."), "service-safety-space", pair("أدوات تدريب مرتبة على أرضية الجيم", "Training tools arranged on a gym floor"))
      ]
    }
  };
  const ui = {
    home: pair("العودة للرئيسية", "Back to home"),
    language: pair("اختيار اللغة", "Choose language"),
    service: pair("خدمات الجيم", "Gym services"),
    details: pair("تفاصيل الخدمة", "Service details"),
    related: pair("اكتشف خدمات أخرى", "Explore other services"),
    explore: pair("عرض الخدمة", "View service"),
    missing: pair("الخدمة غير موجودة", "Service not found"),
    missingDescription: pair("اختر إحدى الخدمات التالية لعرض تفاصيلها.", "Choose a service below to view its details."),
    all: pair("جميع الخدمات", "All services")
  };
  const storageKey = "galaxy-gym-language";
  let language = "ar";
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "ar" || saved === "en") language = saved;
  } catch (_) {}
  const t = (value) => value[language];
  function applyLanguage(next, persist = true) {
    if (next !== "ar" && next !== "en") return;
    language = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    if (persist) {
      try { localStorage.setItem(storageKey, next); } catch (_) {}
    }
    document.querySelectorAll("[data-ar][data-en]").forEach((el) => {
      el.textContent = el.dataset[next];
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = ui[el.dataset.i18n];
      if (value) el.textContent = t(value);
    });
    document.querySelectorAll("[data-i18n-label]").forEach((el) => {
      const value = ui[el.dataset.i18nLabel];
      if (value) el.setAttribute("aria-label", t(value));
    });
    document.querySelectorAll("[data-language]").forEach((el) => {
      const active = el.dataset.language === next;
      el.classList.toggle("active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    document.dispatchEvent(new CustomEvent("galaxy:language", { detail: next }));
  }
  window.GalaxyI18n = { services, ui, t, getLanguage: () => language, setLanguage: applyLanguage };
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-language]");
    if (button) applyLanguage(button.dataset.language);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey && (event.newValue === "ar" || event.newValue === "en")) {
      applyLanguage(event.newValue, false);
    }
  });
  applyLanguage(language, false);
})();
