(() => {
  const pair = (ar, en) => ({ ar, en });
  const section = (title, description, image, alt) => ({ title, description, image: `img/${image}.jpg`, alt });
  const services = {
    equipment: {
      title: pair("أحدث الأجهزة", "Latest equipment"),
      description: pair("مساحات تدريب مجهزة بمعدات القوة والأوزان الحرة وأجهزة الكارديو لتنوع تمارينك.", "A training space with strength machines, free weights and cardio equipment for a varied workout."),
      sections: [
        section(pair("معدات القوة", "Strength machines"), pair("تساعدك أجهزة المقاومة على تدريب مجموعات عضلية مختلفة بحركة مستقرة. اضبط المقعد والمقابض بما يناسبك قبل البدء.", "Resistance machines support training for different muscle groups with a controlled movement. Adjust the seat and handles to fit before starting."), "service-equipment", pair("أجهزة القوة والمقاومة داخل Galaxy Gym", "Strength and resistance machines inside Galaxy Gym")),
        section(pair("الأوزان الحرة", "Free weights"), pair("تتيح الدمبلز والباربلز خيارات متعددة لتمارين القوة. اختر وزنًا مناسبًا وركز على التحكم في كل حركة.", "Dumbbells and barbells offer a range of strength exercises. Choose a suitable weight and focus on controlling each movement."), "service-equipment-weights", pair("تمارين الأوزان الحرة بالدمبلز داخل Galaxy Gym", "Free weights dumbbell training inside Galaxy Gym")),
        section(pair("أجهزة الكارديو", "Cardio equipment"), pair("استخدم جهاز المشي وغيره من أجهزة الكارديو لتنويع نشاطك الهوائي. ابدأ بوتيرة مريحة وزدها تدريجيًا حسب قدرتك.", "Use the treadmill and other cardio equipment to vary your aerobic activity. Start at a comfortable pace and build gradually."), "service-equipment-cardio", pair("منطقة أجهزة المشي والكارديو داخل Galaxy Gym", "Treadmills and cardio area inside Galaxy Gym"))
      ]
    },
    health: {
      title: pair("متابعة صحية", "Health follow-up"),
      description: pair("متابعة لنشاطك وتقدمك مع توجيه عملي يساعدك على التدريب بوتيرة تناسبك.", "Track your activity and progress with practical guidance for training at a pace that suits you."),
      sections: [
        section(pair("متابعة النشاط", "Activity tracking"), pair("راقب مدة نشاطك ووتيرته خلال التمرين لتتعرف على نمط تدريبك. يمكن أن تساعدك الساعة الرياضية في تسجيل هذه المعلومات.", "Notice the duration and pace of your activity during a session. A fitness watch can help you record these details."), "service-health", pair("متدربون في حصة الدراجات الثابتة لمتابعة النشاط داخل Galaxy Gym", "Members during a spin cycling session tracking activity inside Galaxy Gym")),
        section(pair("مراجعة التقدم", "Progress reviews"), pair("راجع سجل تمارينك بانتظام لملاحظة ما تحسن وما يحتاج إلى وقت إضافي. استخدم أهدافًا تدريجية يمكن متابعتها.", "Review your training notes regularly to see what has improved and what needs more time. Set gradual, trackable goals."), "service-health-progress", pair("مدربون يتابعون تقدم المتدربين في حصة الجمباز", "Coaches guiding trainees progress in gymnastics class")),
        section(pair("التوجيه أثناء التدريب", "Guidance during training"), pair("اطلب من المدرب توضيح طريقة الحركة والراحة بين الجولات. أخبره إذا شعرت بألم أو دوار وتوقف عن التمرين عند الحاجة.", "Ask a trainer about movement technique and rest between sets. Tell them if you feel pain or dizziness and stop exercising when needed."), "service-health-guidance", pair("مدرب يوجه متدربًا أثناء التمرين داخل Galaxy Gym", "A trainer guiding a member during a workout inside Galaxy Gym"))
      ]
    },
    trainers: {
      title: pair("مدربين محترفين", "Professional trainers"),
      description: pair("توجيه فردي يساعدك على تنظيم التدريب وتحسين أسلوب الحركة والاستعداد لكل حصة.", "Individual coaching to help you structure training, refine movement and prepare for each session."),
      sections: [
        section(pair("التدريب الشخصي", "Personal training"), pair("ناقش أهدافك وخبرتك مع المدرب لوضع خطة تدريب تناسب وقتك ومستواك. تتغير الخطة مع تقدمك واحتياجاتك.", "Discuss your goals and experience with a trainer to shape a plan around your schedule and level. The plan can evolve as your needs change."), "service-trainers", pair("مدرب يوجه متدربًا على جهاز رياضي داخل Galaxy Gym", "A trainer guiding a member on a gym machine inside Galaxy Gym")),
        section(pair("تحسين الأداء", "Improving technique"), pair("يراقب المدرب طريقة تنفيذ التمرين ويقدم ملاحظات عن الوضعية والتحكم. يساعد التدرج في الحمل على بناء مهارة الحركة بثبات.", "A trainer observes your exercise technique and offers feedback on position and control. Gradual changes in load help you practice movements consistently."), "service-trainers-performance", pair("مدرب يتابع الأداء الحركي في حصة الجمباز", "A coach monitoring technique during gymnastics training")),
        section(pair("الإحماء والاستعداد", "Warm-up and preparation"), pair("ابدأ بحركات خفيفة تناسب التمرين القادم. يمكن للمدرب اقتراح إحماء تدريجي يساعدك على الاستعداد للحصة.", "Begin with light movements suited to the session ahead. A trainer can suggest a gradual warm-up to help you prepare."), "service-trainers-warmup", pair("تمارين إحماء وإطالة على بساط التدريب في Galaxy Gym", "Warm-up and stretching on the training mat at Galaxy Gym"))
      ]
    },
    spa: {
      title: pair("سبا واسترخاء", "Spa & relaxation"),
      description: pair("وقت للهدوء والراحة بعد التمرين ضمن أجواء تساعدك على الاسترخاء.", "A calm space to slow down and enjoy some rest after training."),
      sections: [
        section(pair("أجواء السبا", "Spa surroundings"), pair("تمنحك الأجواء الهادئة والإضاءة الدافئة فرصة للاسترخاء بعد النشاط البدني. خذ وقتك وانتقل بهدوء من التمرين إلى الراحة.", "Warm lighting and calm surroundings offer a chance to relax after activity. Take your time transitioning from exercise to rest."), "service-spa", pair("جلسات وورش التدليك والاسترخاء في Galaxy Gym", "Massage and relaxation sessions at Galaxy Gym")),
        section(pair("جلسات الاسترخاء", "Relaxation sessions"), pair("تساعد جلسات الاسترخاء على تخصيص وقت للهدوء وتخفيف التوتر اليومي. اسأل فريق المكان عن الجلسات المتاحة وما يناسب تفضيلاتك.", "Relaxation sessions offer dedicated time to unwind from everyday tension. Ask the team about available sessions and what suits your preferences."), "service-spa-relaxation", pair("جلسات التدليك المتخصصة داخل Galaxy Gym", "Specialized massage sessions at Galaxy Gym")),
        section(pair("الراحة بعد التمرين", "Post-workout rest"), pair("امنح نفسك وقتًا للراحة وشرب الماء بعد التمرين. اجعل الاسترخاء جزءًا مريحًا من روتينك اليومي.", "Make time to rest and drink water after your workout. Let relaxation be a comfortable part of your routine."), "service-spa-rest", pair("الواجهة الخارجية ومساحة الراحة والمسبح في Galaxy Gym", "Galaxy Gym exterior and outdoor pool relaxation area"))
      ]
    },
    activities: {
      title: pair("أنشطة متنوعة", "Varied activities"),
      description: pair("نوّع روتينك بين الحصص الجماعية والكارديو والرقص الشرقي.", "Bring variety to your routine with group workouts, cardio and oriental dance."),
      sections: [
        section(pair("التمارين الجماعية", "Group workouts"), pair("تدرب مع المجموعة في حصة يقودها مدرب. تجمع الحصص بين الحركة والتفاعل وتتيح لك المشاركة بوتيرة تناسبك.", "Join a trainer-led group session. Classes combine movement and interaction, with room to work at your own pace."), "service-activities", pair("حصة كاراتيه وتدريب جماعي في Galaxy Gym", "Karate and group training class at Galaxy Gym")),
        section(pair("الكارديو", "Cardio"), pair("جرّب التمارين الهوائية على أجهزة مثل الدراجة الثابتة. بدّل بين فترات النشاط والراحة بما يلائم مستوى لياقتك.", "Try aerobic exercise on equipment such as a stationary bike. Alternate activity and rest in a way that suits your fitness level."), "service-activities-cardio", pair("تدريب الدراجات الثابتة والكارديو في Galaxy Gym", "Spinning and cardio workout at Galaxy Gym")),
        section(pair("الرقص الشرقي", "Oriental dance"), pair("استكشف الإيقاع والتنسيق من خلال حركات الرقص الشرقي. ابدأ بالخطوات الأساسية وركز على الحركة المريحة والتدرج.", "Explore rhythm and coordination through oriental dance movements. Start with basic steps and focus on comfortable, gradual practice."), "service-activities-dance", pair("تمارين المرونة والتوازن والحركة في Galaxy Gym", "Flexibility, balance and movement class at Galaxy Gym"))
      ]
    },
    safety: {
      title: pair("بيئة آمنة", "Safe environment"),
      description: pair("مساحة منظمة تشجع على الاستخدام المناسب للمعدات واحترام مساحة الآخرين.", "An organized space that encourages proper equipment use and respect for others’ training areas."),
      sections: [
        section(pair("تنظيم المساحة", "An organized space"), pair("اترك الممرات ومساحات الحركة خالية لتسهيل التنقل. انتبه لمن حولك قبل بدء التمرين أو تغيير مكانك.", "Keep walkways and movement areas clear so everyone can move around. Check your surroundings before starting an exercise or changing position."), "service-safety", pair("صالة Galaxy Gym الواسعة والمنظمة", "Spacious and organized Galaxy Gym floor")),
        section(pair("ترتيب المعدات", "Equipment storage"), pair("أعد الأوزان والأدوات إلى أماكنها بعد الاستخدام. يساعد ترتيب المعدات على إبقاء الأرضية خالية ويسهل على الآخرين العثور عليها.", "Return weights and tools to their storage areas after use. Keeping equipment organized leaves the floor clear and helps others find what they need."), "service-safety-equipment", pair("أجهزة المقاومة والأوزان المرتبة في Galaxy Gym", "Organized strength machines and weights at Galaxy Gym")),
        section(pair("الاستخدام المناسب", "Using equipment properly"), pair("تعرف على طريقة استخدام الجهاز قبل تشغيله واطلب المساعدة عند الحاجة. اترك مساحة كافية حولك أثناء الحركة.", "Learn how to use a machine before starting and ask for help when needed. Leave enough space around you while moving."), "service-safety-space", pair("منطقة التدريب المتكاملة داخل Galaxy Gym", "Well-spaced training floor inside Galaxy Gym"))
      ]
    }
  };
  const extraDetails = {
    equipment: [
      [
        pair("كل جهاز له إحساس مختلف في الحركة، وده بيخلي اختيار التمرين ممتعًا لما تحب تغيّر روتينك. تقدر تبدأ بجهاز مألوف وتتعرف بالتدريج على الخيارات الأخرى الموجودة حولك.", "Each machine feels a little different to use, which makes it easier to bring variety into your routine. Start with a familiar station and get to know the other options gradually."),
        pair("قبل كل مجموعة، خذ لحظة للتأكد من وضع المقعد ومساحة الحركة. التفاصيل الصغيرة دي تخلي وقتك على الجهاز أهدأ وأسهل في التنظيم، خصوصًا لما يكون عندك أكثر من تمرين في الحصة.", "Before a set, take a moment to check the seat and your range of movement. Those small adjustments make your time at the machine feel more comfortable, especially when your session includes several exercises.")
      ],
      [
        pair("من الجميل في الأوزان الحرة إنك تقدر تختار حركة تناسب المساحة المتاحة لك وتتنقل بين تمارين مختلفة. الدمبلز والباربلز يقدمان خيارات واسعة، وكل اختيار له طريقة استخدامه الخاصة.", "Free weights give you room to choose between many movements and move from one exercise to another. Dumbbells and barbells each offer different ways to work, depending on the movement you are practicing."),
        pair("رتّب أوزانك قبل البداية وأعدها إلى مكانها عند الانتهاء. لو كانت الحركة جديدة عليك، ابدأ بوزن خفيف واطلب من المدرب توضيح الطريقة المناسبة قبل زيادة الحمل.", "Set out your weights before you begin and return them when you finish. If a movement is new to you, start light and ask a trainer to explain the technique before increasing the load.")
      ],
      [
        pair("الكارديو مساحة مناسبة لتغيير إيقاع الحصة، سواء كنت تفضّل المشي أو الحركة بوتيرة أسرع. اختيار الجهاز والسرعة يعتمد على راحتك وما تريد أن تركز عليه في ذلك اليوم.", "Cardio is a useful way to change the rhythm of a session, whether you prefer walking or moving at a quicker pace. Your choice of machine and speed can reflect what feels comfortable that day."),
        pair("حاول أن تترك وقتًا للبدء والتهدئة بدل الانتقال المفاجئ بين السرعات. حتى الدقائق القليلة التي تقضيها في ضبط الجهاز تساعدك على الدخول في التمرين بصورة أكثر هدوءًا.", "Leave time to ease in and slow down instead of jumping between speeds. Even a few moments spent adjusting the machine can help you settle into the session comfortably.")
      ]
    ],
    health: [
      [
        pair("متابعة النشاط تعني إنك تلاحظ وقت الحركة والراحة وتتعرف على إيقاعك المعتاد. مع الوقت، قد تلاحظ أن بعض الأيام تناسبها حصة أخف وأن أيامًا أخرى تسمح بنشاط أطول.", "Tracking activity means noticing when you move and rest, and learning your usual rhythm. Over time, you may find that some days suit a lighter session while others allow a little more activity."),
        pair("لو بتستخدم ساعة رياضية، سجل المعلومات التي تهمك من غير ما تنشغل بالأرقام طوال الوقت. إحساسك أثناء الحركة مهم أيضًا، ويمكنك مشاركة ملاحظاتك مع المدرب عند الحاجة.", "If you use a fitness watch, record the details that matter to you without feeling tied to the numbers. How you feel during movement matters too, and you can share those observations with your trainer.")
      ],
      [
        pair("مراجعة التقدم بتكون أوضح لما يكون عندك سجل بسيط للحصص. اكتب التمارين التي جربتها وكيف كان شعورك بعدها، ثم ارجع للملاحظات من وقت لآخر لترى الصورة بشكل أوسع.", "Progress is easier to review when you keep a simple session log. Note the exercises you tried and how you felt afterward, then look back occasionally to see the bigger picture."),
        pair("مش لازم يكون كل أسبوع مشابهًا للي قبله. التغييرات في النوم والوقت المتاح والراحة قد تؤثر في التدريب، ومراجعة هذه التفاصيل تساعدك على اختيار أهداف واقعية تناسب جدولك.", "Every week does not need to look the same. Sleep, available time and rest can all affect training, and reviewing those details can help you choose realistic goals for your schedule.")
      ],
      [
        pair("التوجيه أثناء الحصة يتيح لك أن تسأل عن أي حركة غير واضحة في وقتها. يقدر المدرب شرح الخطوات أو اقتراح تعديل بسيط في الوضعية حتى تفهم التمرين بشكل أفضل.", "Guidance during a session gives you a chance to ask about a movement as soon as it feels unclear. A trainer can explain the steps or suggest a small adjustment so you understand the exercise better."),
        pair("شارك ما تشعر به من تعب أو عدم ارتياح، وخذ وقتًا كافيًا للراحة بين الجولات. إذا ظهر ألم أو دوار فتوقف واطلب المساعدة المناسبة قبل استكمال النشاط.", "Share how tired or uncomfortable you feel and allow enough rest between sets. If pain or dizziness appears, stop and seek appropriate help before continuing the activity.")
      ]
    ],
    trainers: [
      [
        pair("التدريب الشخصي يبدأ عادةً بحوار عن خبرتك وما تحب أن تتعلمه. لما تكون الصورة واضحة للمدرب، يصبح من الأسهل ترتيب الحصة واختيار تمارين تناسب وقتك ومستواك الحالي.", "Personal training often begins with a conversation about your experience and what you would like to learn. A clear picture helps a trainer organize the session around your time and current level."),
        pair("يمكنك طرح الأسئلة في أي مرحلة، سواء عن ترتيب التمارين أو فترات الراحة أو طريقة استخدام جهاز معين. الخطة المفيدة تظل قابلة للتعديل مع تغير احتياجاتك.", "You can ask questions at any point, whether about exercise order, rest periods or a particular machine. A useful plan stays flexible as your needs change.")
      ],
      [
        pair("تحسين الأداء يأخذ وقتًا من الممارسة والانتباه للتفاصيل. أحيانًا تكون ملاحظة واحدة عن وضع اليدين أو سرعة الحركة كافية لتجعل التمرين أوضح وأسهل في التكرار.", "Improving technique takes practice and attention to detail. Sometimes one observation about hand position or movement speed is enough to make an exercise clearer and easier to repeat."),
        pair("ركز على الحركة التي تؤديها الآن، واستفد من الملاحظات قبل الانتقال للتمرين التالي. التدرج في التعلم يساعدك على بناء أساس مريح بدل الاستعجال في زيادة الصعوبة.", "Focus on the movement you are doing now and use the feedback before moving on. Learning gradually gives you time to build a comfortable foundation as exercises become more challenging.")
      ],
      [
        pair("الإحماء يقدم فرصة للانتقال من الراحة إلى الحركة بالتدريج. قد تبدأ بالمشي الخفيف ثم تنتقل إلى حركات بسيطة تشبه ما ستفعله في الجزء الرئيسي من الحصة.", "A warm-up gives you time to transition gradually from rest to movement. You might begin with an easy walk, then practice simple motions similar to those in the main part of the session."),
        pair("اسأل المدرب عن إحماء يناسب تمرين اليوم والوقت المتاح لك. الروتين القصير والمنظم قد يكون أسهل في الالتزام به حين يصبح جزءًا مألوفًا من بداية كل حصة.", "Ask your trainer about a warm-up that fits the day’s workout and the time you have. A short, organized routine may be easier to keep when it becomes a familiar start to each session.")
      ]
    ],
    spa: [
      [
        pair("بعد وقت الحركة، قد يكون الانتقال إلى مكان هادئ جزءًا لطيفًا من يومك. الإضاءة الدافئة والأجواء المريحة تساعدك على أخذ استراحة قصيرة وترك إيقاع التمرين يهدأ.", "After an active session, moving into a quiet space can be a pleasant part of your day. Warm lighting and comfortable surroundings give you a moment to pause as the pace slows."),
        pair("خذ وقتك في اختيار ما يناسبك من خيارات الراحة المتاحة. لا تحتاج إلى الاستعجال، ويمكنك سؤال فريق المكان عن طريقة الاستخدام والمدة المناسبة قبل البدء.", "Take your time choosing among the relaxation options available. There is no need to rush, and the team can explain how to use the space and what to consider before starting.")
      ],
      [
        pair("جلسة الاسترخاء تعطيك فرصة للابتعاد قليلًا عن زحمة اليوم والتركيز على الراحة. تختلف التفضيلات من شخص لآخر، لذلك يفيد أن تسأل عن الخيارات قبل اختيار الجلسة.", "A relaxation session offers a chance to step away from the busy parts of the day and focus on resting. Preferences vary, so it helps to ask about the options before choosing a session."),
        pair("لو كنت تفضّل جلسة قصيرة أو أجواء أكثر هدوءًا، أخبر الفريق بما يناسبك. التواصل البسيط يساعد على جعل وقت الراحة أكثر وضوحًا وراحة لك.", "If you prefer a shorter session or a quieter setting, let the team know what suits you. A simple conversation can make the rest of your visit more comfortable.")
      ],
      [
        pair("الراحة بعد التمرين جزء من ترتيب يومك، خصوصًا عندما تكون الحصة طويلة. اجلس قليلًا واشرب الماء واترك لنفسك فرصة للعودة إلى إيقاعك المعتاد قبل المغادرة.", "Post-workout rest can be part of planning your day, especially after a longer session. Sit for a while, drink water and give yourself time to return to your usual pace before leaving."),
        pair("قد تفضّل الهدوء لدقائق أو مجرد استراحة بسيطة قبل العودة إلى مشاغلك. اختر ما يريحك، واجعل وقت الراحة مرنًا بحيث يتناسب مع جدولك في كل زيارة.", "You might enjoy a few quiet minutes or simply take a brief break before returning to your plans. Choose what feels comfortable and let your rest time fit the schedule of each visit.")
      ]
    ],
    activities: [
      [
        pair("الحصص الجماعية تضيف طاقة مختلفة للتدريب، لأنك تتحرك مع أشخاص يشاركونك وقت النشاط. شرح المدرب وتسلسل التمارين يساعدانك على متابعة الحصة خطوة بخطوة.", "Group classes bring a different energy to training because you move alongside others sharing the session. The instructor’s explanation and the exercise sequence help you follow along step by step."),
        pair("في أول حصة، ركز على فهم الحركات واختر الوتيرة التي تناسبك. يمكنك أخذ استراحة عند الحاجة والعودة للمشاركة عندما تكون مستعدًا.", "In your first class, focus on understanding the movements and choose a pace that suits you. Take a break when needed and rejoin when you feel ready.")
      ],
      [
        pair("أنشطة الكارديو متنوعة في الإيقاع وطريقة الحركة، وده يسمح لك باختيار ما تحب تكراره. الدراجة الثابتة مثلًا تتيح لك تغيير المقاومة والسرعة حسب طبيعة الحصة.", "Cardio activities vary in rhythm and movement, giving you room to choose something you enjoy repeating. A stationary bike, for example, lets you adjust resistance and speed to the session."),
        pair("جرّب فترات نشاط مريحة تتخللها فترات أهدأ. لا تحتاج إلى مقارنة سرعتك بسرعة شخص آخر، فاختيار وتيرة مناسبة يساعدك على الاستمرار والاستمتاع بالنشاط.", "Try comfortable periods of activity with calmer intervals in between. There is no need to match someone else’s speed, and a suitable pace can make the activity easier to enjoy.")
      ],
      [
        pair("الرقص الشرقي يجمع بين الاستماع للإيقاع وتنسيق الحركة. يبدأ التعلم من خطوات بسيطة، ثم تتضح العلاقة بين الحركات مع الممارسة والتكرار بهدوء.", "Oriental dance brings rhythm and coordinated movement together. Learning starts with simple steps, and the relationship between movements becomes clearer with calm, repeated practice."),
        pair("استمتع بتجربة الإيقاعات المختلفة واطلب شرح الحركة إذا احتجت إليه. التركيز على الخطوات الأساسية يمنحك وقتًا لتتعود عليها قبل إضافة حركات جديدة.", "Enjoy trying different rhythms and ask for an explanation whenever a movement is unclear. Spending time on the basics lets you get comfortable before adding new steps.")
      ]
    ],
    safety: [
      [
        pair("المساحة المنظمة تجعل الانتقال بين الأجهزة أسهل على الجميع. قبل بدء أي حركة، لاحظ الممرات ومن يتدرب بجوارك واترك مجالًا يسمح للآخرين بالمرور براحة.", "An organized space makes moving between stations easier for everyone. Before starting a movement, notice the walkways and people nearby, and leave room for others to pass comfortably."),
        pair("لو احتجت أدوات إضافية، ضعها في مكان واضح بعيدًا عن الممرات. هذه العادات البسيطة تساعد على بقاء منطقة التدريب مرتبة طوال وقت الحصة.", "If you need extra tools, place them where they are visible and away from walkways. Simple habits like these help keep the training area orderly throughout the session.")
      ],
      [
        pair("ترتيب الأوزان بعد التمرين يسهّل على العضو التالي العثور على ما يحتاجه. لاحظ مكان كل قطعة عند استخدامها، ثم أعدها إلى الحامل أو المساحة المخصصة لها.", "Putting weights away after a session helps the next member find what they need. Notice where each item belongs when you use it, then return it to its rack or designated space."),
        pair("تجنب ترك الدمبلز أو الأقراص في مسار الحركة، واطلب المساعدة عند نقل أي قطعة يصعب حملها. التنظيم المشترك يجعل المكان أوضح وأسهل في الاستخدام.", "Avoid leaving dumbbells or plates in the path of movement, and ask for help with items that are difficult to carry. Shared organization makes the space easier to use.")
      ],
      [
        pair("كل جهاز له طريقة إعداد واستخدام خاصة به. اقرأ التعليمات الموجودة عليه إن توفرت، واسأل المدرب عن ضبطه إذا لم تكن متأكدًا من موضع المقعد أو المقابض.", "Each machine has its own setup and way of use. Read any instructions provided and ask a trainer about adjustments if you are unsure about the seat or handles."),
        pair("ابدأ الحركة بهدوء وتأكد من وجود مساحة كافية حول الجهاز. لو لاحظت أن شيئًا لا يعمل كما تتوقع، توقف عن استخدامه وأخبر فريق المكان.", "Start the movement slowly and check that there is enough room around the machine. If something does not work as expected, stop using it and tell the team.")
      ]
    ]
  };
  const closingDetails = {
    equipment: [
      pair("مع الوقت هتتعرف على الأجهزة التي تفضّلها وعلى طريقة ترتيبها في الصالة. وجود خيارات متنوعة يسمح لك بالعودة لنفس الحركة أو تجربة أسلوب مختلف يناسب يومك.", "Over time, you will get to know the stations you prefer and where they are in the gym. Having options lets you revisit a familiar movement or try a different approach that suits the day."),
      pair("ولو كنت ترتب حصة فيها أكثر من تمرين، خذ وقتك في الانتقال بين الأوزان. اختيار الأدوات بهدوء يجعل تسلسل الحركات أوضح وأسهل في المتابعة.", "If your session includes several exercises, take your time moving between weights. Choosing your equipment calmly makes the sequence easier to follow."),
      pair("التنوع بين المشي والدراجة وغيرهما يضيف تغييرًا بسيطًا للروتين. اختَر النشاط الذي تستمتع به، واترك لنفسك مساحة لتعديل الوتيرة أثناء الحصة.", "Switching between walking, cycling and other activities adds variety to a routine. Choose an activity you enjoy and leave yourself room to adjust the pace during the session.")
    ],
    health: [
      pair("المتابعة المنتظمة بتساعدك تلاحظ نمط نشاطك من غير ما تضغط على نفسك. سجل بسيط أو ملاحظة قصيرة بعد الحصة ممكن يكونا بداية مناسبة.", "Regular tracking can help you notice your activity patterns without putting pressure on yourself. A simple log or a short note after a session can be a useful place to start."),
      pair("وأنت بتراجع ملاحظاتك، احتفظ بالأشياء الصغيرة اللي تعلمتها عن التمرين. أحيانًا فهم حركة جديدة أو الشعور براحة أكبر فيها يستحق التسجيل مثل أي تقدم آخر.", "As you review your notes, keep track of the little things you have learned. Understanding a new movement or feeling more comfortable with it can be worth noting too."),
      pair("لو عندك سؤال عن نشاط يناسب حالتك الصحية، استشر مختصًا صحيًا مؤهلًا. يمكن للمدرب مساعدتك في فهم التمرين وتنظيمه وفق التوجيه الذي تتلقاه.", "If you have questions about activity and a health condition, consult a qualified healthcare professional. A trainer can help you understand and organize exercises around the guidance you receive.")
    ],
    trainers: [
      pair("مع استمرار اللقاءات، تقدر ترجع مع المدرب للأشياء التي كانت سهلة أو صعبة في الحصص السابقة. الحوار المستمر يساعد على اختيار الخطوة التالية بوضوح.", "As sessions continue, you can revisit what felt easy or difficult in earlier workouts. An ongoing conversation helps make the next step clearer."),
      pair("قد تختلف الملاحظات من تمرين لآخر، لأن كل حركة تحتاج إلى قدر مختلف من التوازن والتحكم. خذ وقتك في التجربة واطلب إعادة الشرح عندما تحتاج إليه.", "Feedback can differ between exercises because each movement calls for its own balance and control. Take time to practice and ask for another explanation whenever it helps."),
      pair("الإحماء مش سباق للوصول للتمرين الرئيسي. هو وقت تهيئ فيه نفسك وتراجع الحركة القادمة، ويمكنك خلاله سؤال المدرب عن ترتيب الحصة.", "A warm-up does not need to be rushed. It is a chance to prepare, review the next movement and ask your trainer about the order of the session.")
    ],
    spa: [
      pair("قد يكون الهدوء بعد التمرين هو الجزء الذي تنتظره من زيارتك. اجعل الانتقال إلى الراحة بسيطًا، واختر ما يتناسب مع وقتك وتفضيلاتك في ذلك اليوم.", "Quiet time after training may be a part of your visit you look forward to. Keep the transition simple and choose what fits your time and preferences that day."),
      pair("من المفيد أن تعرف تفاصيل الجلسة قبل أن تبدأ، بما فيها مدتها وما تتضمنه. اسأل الفريق عن أي شيء غير واضح حتى تختار براحة.", "It helps to know the details of a session before you begin, including its length and what it includes. Ask the team about anything unclear so you can choose comfortably."),
      pair("وأنت ترتب يومك، اترك مساحة صغيرة بين نهاية التمرين وموعدك التالي. هذه الوقفة تمنحك وقتًا لتستريح قبل العودة إلى بقية مشاغلك.", "When planning your day, leave a little space between the end of your workout and your next commitment. That pause gives you time to rest before getting on with the day.")
    ],
    activities: [
      pair("يمكنك تجربة حصة مختلفة من وقت لآخر لتتعرف على أسلوب جديد في الحركة. اسأل عن طبيعة الحصة مسبقًا واختر مستوى تشعر بالراحة معه.", "You can try a different class from time to time to explore a new style of movement. Ask what the session involves beforehand and choose a level that feels comfortable."),
      pair("لو حبيت تغيّر النشاط، جرّب جهازًا مألوفًا بوتيرة مختلفة أو اسأل عن الخيارات المتاحة. التنويع يصبح أسهل عندما تترك لنفسك حرية الاختيار.", "If you want a change, try a familiar machine at a different pace or ask about the options available. Variety is easier to enjoy when you have room to choose."),
      pair("مع تكرار الخطوات، يصبح التعرف على الإيقاع أسهل. تابع شرح المدرب واستمتع بالتعلم على مهل، وخذ استراحة إذا احتجت إليها أثناء الحصة.", "As you repeat the steps, the rhythm can become easier to recognize. Follow the instructor’s explanation, enjoy learning at your own pace and take a break if you need one.")
    ],
    safety: [
      pair("احترام مساحة الآخرين يشمل الانتظار حتى ينتهي الشخص من استخدام الجهاز قبل الاقتراب منه. التواصل الهادئ يساعد على مشاركة المكان بصورة مريحة للجميع.", "Respecting other people’s space includes waiting until someone finishes using a machine before approaching it. Calm communication helps everyone share the space comfortably."),
      pair("بعد إعادة الأدوات، تأكد أنها مستقرة في مكانها وأن المنطقة حول الحامل خالية. هذه الخطوة البسيطة تسهّل بداية التمرين على العضو التالي.", "After returning equipment, check that it is stable and the area around the rack is clear. This small step makes it easier for the next member to begin."),
      pair("إذا كنت تستخدم جهازًا لأول مرة، اطلب توضيحًا عمليًا لطريقة ضبطه. معرفة الإعدادات الأساسية تساعدك على أخذ وقتك أثناء التدريب والانتباه لمساحتك.", "If you are using a machine for the first time, ask for a practical explanation of its setup. Knowing the basic adjustments lets you take your time and pay attention to your space.")
    ]
  };
  Object.entries(services).forEach(([key, service]) => {
    service.sections.forEach((section, index) => {
      section.paragraphs = [...extraDetails[key][index], closingDetails[key][index]];
    });
  });

  const ui = {
    home: pair("العودة للرئيسية", "Back to home"),
    language: pair("اختيار اللغة", "Choose language"),
    menu: pair("القائمة الرئيسية", "Main menu"),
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
