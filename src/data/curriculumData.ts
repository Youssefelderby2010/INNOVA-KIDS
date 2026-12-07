export type Language = 'ar' | 'en';
export type GradeId = 'grade4' | 'grade5' | 'grade6';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface UnitLesson {
  number: number;
  title: LocalizedText;
  practice: LocalizedText;
}

export interface CurriculumUnit {
  id: string;
  order: string;
  title: LocalizedText;
  englishSubtitle: string;
  summary: LocalizedText;
  highlights: LocalizedText[];
  unitProject: LocalizedText;
  lessons: UnitLesson[];
}

export interface GradeStage {
  id: GradeId;
  numeric: string;
  shortLabel: LocalizedText;
  title: LocalizedText;
  stageName: string;
  motto: LocalizedText;
  heroStepLabel: LocalizedText;
  heroAction: LocalizedText;
  accentHex: string;
  accentTextClass: string;
  accentBgSoftClass: string;
  accentBorderClass: string;
  approachNote: LocalizedText;
  skills: LocalizedText[];
  units: CurriculumUnit[];
  projectExamples: LocalizedText[];
  graduationProject: LocalizedText;
  yearOutcome: LocalizedText;
  parentComparison: {
    mindset: LocalizedText;
    tools: LocalizedText;
    output: LocalizedText;
    independence: LocalizedText;
  };
}

export interface ShowcaseProject {
  id: string;
  gradeId: GradeId;
  gradeLabel: LocalizedText;
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  tools: LocalizedText;
  studentRole: LocalizedText;
  learningGoals: LocalizedText[];
}

export interface ParentOutcome {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface RubricCriterion {
  id: string;
  title: LocalizedText;
  weight: number;
  description: LocalizedText;
  indicators: LocalizedText[];
}

export interface SafetyPillar {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const HERO_IMAGE = '/src/assets/images/hero_innovation_studio_1796624404360.jpg';

export const UI_COPY = {
  brandTitle: {
    ar: 'من الفكرة إلى الابتكار',
    en: 'From Idea to Innovation',
  },
  nav: {
    journey: { ar: 'رحلة طفلك', en: 'Child Journey' },
    grades: { ar: 'المراحل الدراسية', en: 'Grade Levels' },
    projects: { ar: 'نماذج المشروعات', en: 'Project Models' },
    parents: { ar: 'لأولياء الأمور', en: 'For Parents' },
    teachers: { ar: 'للمدرسين', en: 'For Teachers' },
  },
  langToggle: {
    ar: 'English',
    en: 'العربية',
  },
  hero: {
    eyebrow: {
      ar: 'منهج تكنولوجي إبداعي · الصف الرابع إلى السادس الابتدائي',
      en: 'Creative Technology Curriculum · Grades 4 to 6',
    },
    headline: {
      ar: 'مش مجرد تعلم تكنولوجيا... دي رحلة صناعة المستقبل',
      en: 'Not Just Learning Technology... A Journey to Build the Future',
    },
    description: {
      ar: 'من أول لعبة يصممها الطفل، إلى أول منتج رقمي يبتكره، وصولًا إلى حلول ذكية يصنعها باستخدام الذكاء الاصطناعي.',
      en: 'From the first game a child designs, to the first digital product they build, all the way to smart solutions created with AI.',
    },
    primaryCta: {
      ar: 'اكتشف رحلة التعلم',
      en: 'Explore the Learning Journey',
    },
    secondaryCta: {
      ar: 'استكشف المراحل الدراسية',
      en: 'Explore Grade Levels',
    },
    philosophyQuote: {
      ar: 'نحن لا نعلّم الطفل البرمجة لمجرد كتابة الأكواد، بل نعلّمه كيف يحوّل أفكاره إلى ألعاب وتطبيقات ومنتجات رقمية وحلول ذكية.',
      en: 'We do not teach children coding just to type lines of code—we teach them how to turn ideas into games, apps, digital products, and smart solutions.',
    },
    imageAlt: {
      ar: 'بيئة تعلم تكنولوجي إبداعي تضم تصميم ألعاب مرئية ونموذج منزل ذكي وتخطيط واجهات تطبيقات',
      en: 'Creative technology learning desk featuring visual game design on a tablet, a miniature smart home prototype, and app interface sketches',
    },
    journeyLabel: {
      ar: 'مسار التطور عبر ثلاث سنوات دراسية — اضغط على أي مرحلة لاستكشافها',
      en: 'Three-year progression path — select any stage to inspect',
    },
  },
  journeySection: {
    kicker: {
      ar: 'استكشاف تفاعلي للمنهج',
      en: 'Interactive Curriculum Explorer',
    },
    title: {
      ar: 'اكتشف رحلة طفلك',
      en: "Discover Your Child's Journey",
    },
    subtitle: {
      ar: 'اختر الصف الدراسي لتشاهد المهارات العملية، الوحدات التعليمية، أمثلة المشروعات، ومشروع التخرج والنتيجة المتوقعة بنهاية العام.',
      en: 'Select a grade level to explore practical skills, learning units, illustrative projects, the graduation capstone, and expected year-end outcomes.',
    },
    skillsLabel: { ar: 'المهارات التي سيكتسبها الطفل', en: 'Skills Your Child Will Gain' },
    unitsLabel: { ar: 'الوحدات التعليمية (اضغط على الوحدة لعرض الدروس)', en: 'Learning Units (Select a unit to inspect lessons)' },
    examplesLabel: { ar: 'أمثلة للمشروعات التطبيقية', en: 'Illustrative Project Examples' },
    graduationLabel: { ar: 'مشروع التخرج', en: 'Graduation Project' },
    outcomeLabel: { ar: 'النتيجة المتوقعة بنهاية السنة', en: 'Expected End-of-Year Outcome' },
    lessonsCountLabel: { ar: '3 دروس تطبيقية + مشروع وحدة', en: '3 Practical Lessons + Unit Project' },
    unitProjectLabel: { ar: 'مشروع نهاية الوحدة', en: 'Unit Capstone' },
  },
  gradesSection: {
    kicker: { ar: 'خريطة المراحل الدراسية', en: 'Complete Grade Roadmap' },
    title: { ar: 'ثلاث مراحل متكاملة تبني المبتكر الصغير خطوة بخطوة', en: 'Three Cohesive Stages Building Young Innovators Step by Step' },
    subtitle: {
      ar: 'كل صف دراسي يبني فوق مهارات الصف السابق بسلاسة: من تصميم الألعاب المرئية، إلى بناء المنتجات الرقمية دون كتابة أكواد معقدة، وصولًا إلى ابتكار حلول ذكية.',
      en: 'Each grade builds smoothly on the last: from visual game creation, to no-code digital products, to AI assistants and smart real-world solutions.',
    },
    graduationPrefix: { ar: 'مشروع التخرج:', en: 'Graduation Project:' },
    exploreStageCta: { ar: 'اعرض تفاصيل المرحلة تفاعليًا', en: 'Inspect Stage Interactively' },
  },
  projectsSection: {
    kicker: { ar: 'معرض النماذج التصورية', en: 'Conceptual Showcase' },
    title: { ar: 'ماذا يمكن لطفلك أن يبتكر؟', en: 'What Can Your Child Build?' },
    subtitle: {
      ar: 'استعرض نماذج توضيحية تصورية لمشروعات يبنيها الطلاب خلال المراحل الدراسية الثلاث.',
      en: 'Browse illustrative conceptual prototypes of projects students can design across the three grades.',
    },
    disclaimer: {
      ar: 'ملاحظة مهمة: المشروعات المعروضة أدناه هي نماذج توضيحية تصورية توضح طبيعة المخرجات التي يتدرب الطفل على بنائها داخل المنهج، وليست أعمالًا منسوبة لطلاب حقيقيين.',
      en: 'Important note: The projects shown below are illustrative conceptual models demonstrating what students learn to create in this curriculum, not claims of previously submitted student work.',
    },
    filterAll: { ar: 'كل النماذج', en: 'All Models' },
    viewDetails: { ar: 'عرض تفاصيل النموذج', en: 'Inspect Model Details' },
    modalTools: { ar: 'الأدوات والبيئة التعليمية', en: 'Tools & Learning Environment' },
    modalRole: { ar: 'دور الطالب في التنفيذ', en: 'Student Role' },
    modalGoals: { ar: 'المخرجات التعليمية للمشروع', en: 'Key Learning Outcomes' },
    close: { ar: 'إغلاق', en: 'Close' },
  },
  parentsSection: {
    kicker: { ar: 'دليل ولي الأمر', en: 'For Parents' },
    title: { ar: 'ماذا سيكتسب طفلك؟', en: 'What Will Your Child Gain?' },
    subtitle: {
      ar: 'أكثر من مجرد استخدام للشاشات — المنهج يحول وقت الطفل أمام التكنولوجيا من استهلاك سلبي إلى تفكير منظم، تصميم، وإنتاج حقيقي.',
      en: 'Far beyond passive screen time—this curriculum turns technology use into structured thinking, purposeful design, and tangible creation.',
    },
    comparisonTitle: {
      ar: 'كيف يتطور طفلك عبر السنوات الثلاث؟',
      en: 'How Your Child Grows Across the Three Years',
    },
    comparisonSubtitle: {
      ar: 'مقارنة واضحة توضح الفارق في التفكير والأدوات ونوع المخرجات بين الصف الرابع والخامس والسادس.',
      en: 'A clear comparison showing how mindset, tools, outputs, and independence progress from Grade 4 through Grade 6.',
    },
    rows: {
      mindset: { ar: 'طريقة التفكير', en: 'Mindset Shift' },
      tools: { ar: 'الأدوات الأساسية', en: 'Core Tools' },
      output: { ar: 'نوع المخرجات', en: 'Project Output' },
      independence: { ar: 'مستوى الاستقلالية', en: 'Independence Level' },
    },
  },
  teachersSection: {
    kicker: { ar: 'دليل المعلم والمشرف التربوي', en: 'For Teachers & Educators' },
    title: { ar: 'التعلم بالممارسة والمشروعات', en: 'Learning by Doing & Projects' },
    subtitle: {
      ar: 'منهجية تدريس واضحة تمنح المعلم خطة منظمة لكل حصة، وتجعل الطالب شريكًا نشطًا في التفكير والتصميم والتنفيذ والعرض.',
      en: 'A structured teaching framework giving educators a clear blueprint for every session while keeping students active across ideation, design, building, and presentation.',
    },
    pillarsTitle: { ar: 'فلسفة التدريس داخل الفصل', en: 'Classroom Teaching Philosophy' },
    rubricTitle: { ar: 'نظام تقييم المشروعات (100%)', en: 'Project Assessment Rubric (100%)' },
    rubricSubtitle: {
      ar: 'تقييم عادل وشامل يركز على عملية التفكير والابتكار وجودة التنفيذ، وليس على الحفظ النظري. جرّب محاكي التقييم التفاعلي لمعاينة طريقة احتساب الدرجة.',
      en: 'A balanced evaluation framework rewarding execution, problem-solving, design, creativity, and presentation rather than rote memorization. Try the interactive rubric calculator below.',
    },
    simulatorTitle: { ar: 'محاكي التقييم للمعلم', en: 'Interactive Teacher Rubric Preview' },
    simulatorReset: { ar: 'إعادة الضبط', en: 'Reset' },
    simulatorTotal: { ar: 'النتيجة التقديرية للمشروع', en: 'Calculated Project Score' },
    levelLabels: {
      emerging: { ar: 'مبتدئ', en: 'Emerging' },
      developing: { ar: 'متقدم', en: 'Developing' },
      proficient: { ar: 'متقن', en: 'Proficient' },
      exemplary: { ar: 'مبتكر متميز', en: 'Exemplary' },
    },
  },
  timelineSection: {
    kicker: { ar: 'هيكلة العام الدراسي', en: 'Annual Curriculum Structure' },
    title: { ar: 'خطة سنوية منظمة وواضحة لكل صف', en: 'A Clear, Structured Annual Plan for Every Grade' },
    subtitle: {
      ar: 'لكل صف دراسي 3 وحدات متدرجة، تضم كل وحدة 3 دروس تطبيقية بإجمالي 9 دروس أساسية، تتوّج بمشروع تخرج في نهاية العام.',
      en: 'Each grade spans 3 progressive units of 3 hands-on lessons each—9 core lessons total—culminating in an end-of-year graduation project.',
    },
    metrics: [
      { value: '3', label: { ar: 'وحدات متدرجة', en: 'Progressive Units' } },
      { value: '3', label: { ar: 'دروس لكل وحدة', en: 'Lessons per Unit' } },
      { value: '9', label: { ar: 'دروس أساسية تطبيقية', en: 'Core Hands-On Lessons' } },
      { value: '1', label: { ar: 'مشروع تخرج سنوي', en: 'Annual Graduation Capstone' } },
    ],
    lessonPrefix: { ar: 'الدرس', en: 'Lesson' },
    graduationStage: { ar: 'المرحلة الختامية', en: 'Capstone Finale' },
  },
  safetySection: {
    kicker: { ar: 'الوعي والمسؤولية التكنولوجية', en: 'Digital Citizenship & Safety' },
    title: { ar: 'الأمان الرقمي والاستخدام الواعي للتكنولوجيا', en: 'Digital Safety & Responsible AI Habits' },
    subtitle: {
      ar: 'نغرس عادات الاستخدام الآمن والمسؤول في كل مرحلة، ليصبح الطفل مستخدمًا واعيًا يحمي خصوصيته ويتحقق من المعلومات.',
      en: 'Safe, mindful digital habits are woven into every stage so students protect their privacy and critically verify AI outputs.',
    },
  },
  faqSection: {
    kicker: { ar: 'إجابات واضحة ومباشرة', en: 'Frequently Asked Questions' },
    title: { ar: 'الأسئلة الشائعة', en: 'Common Questions from Parents & Teachers' },
    subtitle: {
      ar: 'كل ما يحتاج ولي الأمر والمعلم معرفته حول متطلبات البداية، طبيعة الأدوات، وطريقة التقييم.',
      en: 'Everything parents and educators need to know about prerequisites, tools, deliverables, and grading.',
    },
  },
  footer: {
    mission: {
      ar: 'إطار منهجي تعريفي يهدف إلى تنمية التفكير الإبداعي والابتكار التكنولوجي للأطفال من الصف الرابع إلى السادس الابتدائي عبر مشروعات عملية وأدوات آمنة مناسبة للعمر.',
      en: 'An educational curriculum showcase designed to cultivate creative thinking and practical technology innovation for Grades 4–6 through hands-on projects and age-appropriate tools.',
    },
    sectionsHeading: { ar: 'أقسام الموقع', en: 'Explore Sections' },
    audienceHeading: { ar: 'روابط سريعة', en: 'Quick Access' },
    note: {
      ar: 'منهج «من الفكرة إلى الابتكار» — نموذج تعليمي تعريفي مفتوح لأولياء الأمور والمعلمين. لا يجمع هذا الموقع أي بيانات شخصية.',
      en: 'From Idea to Innovation — Educational curriculum showcase for parents and teachers. This site collects no personal data.',
    },
  },
};

export const GRADE_STAGES: GradeStage[] = [
  {
    id: 'grade4',
    numeric: '04',
    shortLabel: { ar: 'الصف الرابع', en: 'Grade 4' },
    title: { ar: 'الصف الرابع الابتدائي', en: 'Grade 4' },
    stageName: 'Junior Creators',
    motto: { ar: 'تخيل، صمم، اصنع.', en: 'Imagine, Design, Create.' },
    heroStepLabel: { ar: 'الصف الرابع · Junior Creators', en: 'Grade 4 · Junior Creators' },
    heroAction: { ar: 'اصنع لعبتك التفاعلية', en: 'Create a Game' },
    accentHex: '#38BDF8',
    accentTextClass: 'text-sky-300',
    accentBgSoftClass: 'bg-sky-500/12',
    accentBorderClass: 'border-sky-400/35',
    approachNote: {
      ar: 'يعتمد على بيئات مرئية تفاعلية محببة للأطفال مثل Scratch لتأسيس المنطق الإبداعي دون تعقيد.',
      en: 'Uses visual, kid-friendly environments like Scratch to build creative logic without intimidating syntax.',
    },
    skills: [
      { ar: 'فهم التسلسل المنطقي والأحداث التفاعلية', en: 'Logical sequencing & interactive events' },
      { ar: 'تصميم الشخصيات والخلفيات والقصص البصرية', en: 'Character, scene & visual storytelling design' },
      { ar: 'بناء منطق النقاط والمستويات والتحديات', en: 'Scoring, levels & game challenge logic' },
      { ar: 'تصميم واجهات تطبيقات وأزرار وتنقل بسيط', en: 'Interactive buttons, screens & navigation' },
      { ar: 'عرض الفكرة وشرح خطوات بناء المشروع بثقة', en: 'Presenting ideas & explaining project logic' },
    ],
    units: [
      {
        id: 'g4-u1',
        order: '01',
        title: { ar: 'استوديو الألعاب', en: 'Game Studio' },
        englishSubtitle: 'Game Studio',
        summary: {
          ar: 'يدخل الطفل عالم صناعة الألعاب من خلال بيئة Scratch، فيصمم شخصياته وخلفياته ويحولها إلى لعبة ممتعة بمستويات وتحديات.',
          en: 'Students step into game creation with Scratch, designing characters, backdrops, levels, scores, and playful challenges.',
        },
        highlights: [
          { ar: 'التعرف على بيئة Scratch ومنطق الكتل المرئية', en: 'Exploring the Scratch workspace & visual blocks' },
          { ar: 'تصميم الشخصيات والخلفيات والحركة التفاعلية', en: 'Designing characters, backdrops & responsive motion' },
          { ar: 'إنشاء لعبة تحتوي على مستويات ونقاط وتحديات', en: 'Building a multi-level game with scores & challenges' },
        ],
        unitProject: { ar: 'لعبة مغامرات من مستويين مع نظام نقاط', en: 'Two-level adventure game with live scoring' },
        lessons: [
          {
            number: 1,
            title: { ar: 'اكتشاف بيئة Scratch وبناء أول حركة', en: 'Discovering Scratch & First Interactive Motion' },
            practice: { ar: 'تحريك شخصية بالأسهم والتحكم في الأحداث', en: 'Keyboard-controlled sprite movement & events' },
          },
          {
            number: 2,
            title: { ar: 'تصميم الشخصيات والخلفيات والمؤثرات', en: 'Designing Characters, Backdrops & Effects' },
            practice: { ar: 'رسم وتعديل الشخصيات وربط الأصوات بالتفاعل', en: 'Custom sprites, scenes & sound feedback' },
          },
          {
            number: 3,
            title: { ar: 'المستويات والنقاط والتحديات الذكية', en: 'Levels, Scoring & Game Challenges' },
            practice: { ar: 'إضافة عداد نقاط ومراحل فوز وخسارة متوازنة', en: 'Score counters, obstacles & win/retry loops' },
          },
        ],
      },
      {
        id: 'g4-u2',
        order: '02',
        title: { ar: 'صنّاع التطبيقات', en: 'App Creators' },
        englishSubtitle: 'App Creators',
        summary: {
          ar: 'يتعلم الطفل كيف تُصمم التطبيقات التفاعلية من خلال الشاشات والأزرار والتنقل، ليصنع تطبيق مسابقات شيّق بالصوت والنتائج.',
          en: 'Students learn how interactive apps work through screens, buttons, and navigation—building a lively audio-enabled Quiz app.',
        },
        highlights: [
          { ar: 'تصميم واجهات تفاعلية مريحة وواضحة', en: 'Designing clear, friendly interactive interfaces' },
          { ar: 'إنشاء أزرار وشاشات وتنقل سلس بينها', en: 'Creating buttons, screens & smooth navigation' },
          { ar: 'إنشاء تطبيق مسابقات Quiz يعرض النتائج ويستخدم الصوت', en: 'Building a Quiz app with scoreboards & audio feedback' },
        ],
        unitProject: { ar: 'تطبيق مسابقات تفاعلي بالمؤثرات الصوتية', en: 'Interactive Quiz App with Audio & Score Screen' },
        lessons: [
          {
            number: 4,
            title: { ar: 'كيف تُصمم واجهة تطبيق جذابة؟', en: 'Designing Clear, Kid-Friendly App Interfaces' },
            practice: { ar: 'تخطيط الشاشة الرئيسية وترتيب العناصر البصرية', en: 'Wireframing home screens & visual hierarchy' },
          },
          {
            number: 5,
            title: { ar: 'الأزرار والتنقل بين الشاشات', en: 'Buttons & Multi-Screen Navigation' },
            practice: { ar: 'ربط الأزرار بشاشات الأسئلة والنتائج', en: 'Connecting interactive controls across screens' },
          },
          {
            number: 6,
            title: { ar: 'بناء تطبيق مسابقات Quiz بالصوت والنتائج', en: 'Building an Audio Quiz App with Instant Scores' },
            practice: { ar: 'برمجة الإجابات الصحيحة وإضافة صوت تشجيعي وعرض النتيجة', en: 'Answer verification, celebration sounds & final score' },
          },
        ],
      },
      {
        id: 'g4-u3',
        order: '03',
        title: { ar: 'مشروعات إبداعية', en: 'Creative Projects' },
        englishSubtitle: 'Creative Projects',
        summary: {
          ar: 'يدمج الطفل كل ما تعلمه في تصميم الألعاب والواجهات لتطوير مشروع رقمي متكامل يعبر عن فكرته ثم يعرضه أمام زملائه.',
          en: 'Students combine game mechanics and UI skills to craft an original creative project and pitch their idea clearly.',
        },
        highlights: [
          { ar: 'دمج المهارات السابقة في فكرة مترابطة', en: 'Combining prior game & UI skills into one idea' },
          { ar: 'تطوير مشروع رقمي إبداعي واختباره', en: 'Developing, testing & refining a creative digital project' },
          { ar: 'عرض المشروع وشرح فكرته بثقة أمام الآخرين', en: 'Presenting the project & explaining how it works' },
        ],
        unitProject: { ar: 'تجهيز وتطوير فكرة مشروع التخرج وعرضه', en: 'Polished Graduation Prototype & Mini Showcase Pitch' },
        lessons: [
          {
            number: 7,
            title: { ar: 'من الفكرة إلى خطة المشروع الرقمي', en: 'From Creative Spark to Project Plan' },
            practice: { ar: 'رسم مخطط اللعبة أو التطبيق وتحديد القواعد', en: 'Storyboarding gameplay rules & screen flow' },
          },
          {
            number: 8,
            title: { ar: 'البناء والتجربة وتحسين الأداء', en: 'Building, Playtesting & Polishing' },
            practice: { ar: 'اختبار المشروع مع زميل وتصحيح الأخطاء المنطقية', en: 'Peer playtesting & fixing interaction bugs' },
          },
          {
            number: 9,
            title: { ar: 'فن عرض المشروع وشرح الفكرة', en: 'Presenting & Explaining Your Creation' },
            practice: { ar: 'تقديم عرض قصير يوضح الفكرة والتحدي والحل', en: 'Structured 2-minute demo of concept & features' },
          },
        ],
      },
    ],
    projectExamples: [
      { ar: 'لعبة مغامرات لجمع النجوم عبر 3 مستويات متدرجة الصعوبة', en: '3-level star-collecting adventure platformer' },
      { ar: 'تطبيق مسابقات تعليمي في العلوم أو الجغرافيا بمؤثرات صوتية', en: 'Science or geography audio Quiz app with score tracking' },
      { ar: 'قصة تفاعلية يختار فيها المستخدم مسار الأحداث', en: 'Interactive choose-your-own-adventure story' },
    ],
    graduationProject: {
      ar: 'لعبة تفاعلية كاملة من تصميم وتنفيذ الطفل بمستويات ونقاط وهوية بصرية خاصة.',
      en: 'A complete interactive game designed and built by the student with custom visuals, levels, and scoring.',
    },
    yearOutcome: {
      ar: 'ينتقل الطفل من مجرد لاعب يستهلك الألعاب إلى صانع يفهم كيف تُبنى الألعاب والتطبيقات التفاعلية ويستطيع تنفيذ فكرته وعرضها بثقة.',
      en: 'Your child shifts from passively playing games to understanding how interactive games and apps work—and confidently building and presenting their own.',
    },
    parentComparison: {
      mindset: { ar: 'من مستهلك للألعاب إلى صانع مبدع', en: 'From game player to creative maker' },
      tools: { ar: 'Scratch وواجهات بصرية تفاعلية', en: 'Scratch & visual interactive studios' },
      output: { ar: 'ألعاب تفاعلية وتطبيقات مسابقات Quiz', en: 'Interactive games & audio Quiz apps' },
      independence: { ar: 'تنفيذ موجه مع حرية كاملة في التصميم والابتكار', en: 'Guided creation with full creative ownership' },
    },
  },
  {
    id: 'grade5',
    numeric: '05',
    shortLabel: { ar: 'الصف الخامس', en: 'Grade 5' },
    title: { ar: 'الصف الخامس الابتدائي', en: 'Grade 5' },
    stageName: 'Young Developers',
    motto: { ar: 'حول أفكارك إلى منتجات رقمية.', en: 'Turn Your Ideas into Digital Products.' },
    heroStepLabel: { ar: 'الصف الخامس · Young Developers', en: 'Grade 5 · Young Developers' },
    heroAction: { ar: 'ابنِ منتجًا رقميًا', en: 'Build a Digital Product' },
    accentHex: '#A78BFA',
    accentTextClass: 'text-violet-300',
    accentBgSoftClass: 'bg-violet-500/12',
    accentBorderClass: 'border-violet-400/35',
    approachNote: {
      ar: 'يعتمد بالكامل على أدوات No-Code والسحب والإفلات والواجهات المرئية — التركيز على التفكير المنتج وتجربة المستخدم دون كتابة أكواد برمجية معقدة.',
      en: 'Built 100% around visual No-Code and drag-and-drop tools—focusing on product thinking and user experience rather than raw syntax.',
    },
    skills: [
      { ar: 'بناء تطبيقات مرئية بأدوات السحب والإفلات (No-Code)', en: 'Building apps visually with No-Code drag-and-drop tools' },
      { ar: 'تصميم تجربة المستخدم وتنظيم الصفحات والتنقل', en: 'Structuring user journeys, pages & clean navigation' },
      { ar: 'إنشاء مواقع إلكترونية بالصور والفيديو والنماذج التفاعلية', en: 'Creating multimedia websites with interactive forms' },
      { ar: 'توظيف أدوات الذكاء الاصطناعي لتوليد وتطوير أفكار المنتجات', en: 'Using AI tools thoughtfully to brainstorm & refine product ideas' },
      { ar: 'اختبار المنتج الرقمي وتحسينه بناءً على ملاحظات المستخدمين', en: 'Testing digital products & iterating from user feedback' },
    ],
    units: [
      {
        id: 'g5-u1',
        order: '01',
        title: { ar: 'بناء التطبيقات بدون كود', en: 'No-Code App Development' },
        englishSubtitle: 'No-Code App Development',
        summary: {
          ar: 'يتعرف الطالب على أدوات السحب والإفلات الحديثة لبناء تطبيق حقيقي متعدد الشاشات بأزرار تفاعلية وتجربة مستخدم واضحة.',
          en: 'Students use visual drag-and-drop builders to design multi-screen applications with interactive buttons and intuitive flow.',
        },
        highlights: [
          { ar: 'بناء تطبيق باستخدام أدوات السحب والإفلات (No-Code)', en: 'Assembling apps visually using drag-and-drop No-Code tools' },
          { ar: 'تصميم الشاشات والأزرار وتناسق الألوان', en: 'Designing structured screens, buttons & visual clarity' },
          { ar: 'إضافة التفاعل والتنقل المنظم بين الصفحات', en: 'Adding interactive actions & multi-page navigation' },
        ],
        unitProject: { ar: 'تطبيق مرئي متعدد الشاشات (مثل دليل مدرسي أو منظم يومي)', en: 'Multi-screen No-Code app (e.g., School Guide or Daily Planner)' },
        lessons: [
          {
            number: 1,
            title: { ar: 'مقدمة إلى أدوات No-Code وتخطيط الشاشات', en: 'Intro to Visual No-Code Builders & Screen Planning' },
            practice: { ar: 'تصميم خريطة شاشات التطبيق بالسحب والإفلات', en: 'Mapping app screens using drag-and-drop components' },
          },
          {
            number: 2,
            title: { ar: 'تصميم الأزرار والبطاقات وتجربة المستخدم', en: 'Designing Buttons, Cards & Friendly Layouts' },
            practice: { ar: 'بناء شاشة رئيسية جذابة وسهلة الاستخدام', en: 'Building an intuitive, well-spaced home screen' },
          },
          {
            number: 3,
            title: { ar: 'التفاعل والتنقل بين الصفحات', en: 'Interactive Actions & Page Navigation' },
            practice: { ar: 'ربط القوائم والأزرار واختبار سلاسة التنقل', en: 'Wiring screen transitions & interactive triggers' },
          },
        ],
      },
      {
        id: 'g5-u2',
        order: '02',
        title: { ar: 'إنشاء المواقع الإلكترونية', en: 'Website Creation' },
        englishSubtitle: 'Website Creation',
        summary: {
          ar: 'يصمم الطالب موقعًا إلكترونيًا متكاملًا باستخدام أدوات بناء مرئية، يضم صفحات منظمة وصورًا وفيديوهات ونماذج تفاعلية جاهزة للنشر.',
          en: 'Students craft a structured website using visual editors—organizing pages, images, videos, and interactive forms, then publishing it safely.',
        },
        highlights: [
          { ar: 'إنشاء موقع إلكتروني منظم بأدوات بناء مرئية', en: 'Building a structured website with visual design tools' },
          { ar: 'تصميم الصفحات وإضافة الصور والفيديو بشكل متناسق', en: 'Laying out pages with curated images & video' },
          { ar: 'إضافة نماذج تفاعلية ونشر الموقع ومراجعته', en: 'Adding interactive forms & publishing the live showcase' },
        ],
        unitProject: { ar: 'موقع إلكتروني تعريفي متكامل عن هواية أو مشروع معرفي', en: 'Published topic or club showcase website with interactive form' },
        lessons: [
          {
            number: 4,
            title: { ar: 'هيكلة الموقع الإلكتروني وتصميم الصفحة الرئيسية', en: 'Website Structure & Home Page Design' },
            practice: { ar: 'تقسيم الأقسام والعناوين بوضوح باستخدام قوالب مرئية', en: 'Organizing sections & visual hierarchy without code' },
          },
          {
            number: 5,
            title: { ar: 'إثراء الصفحات بالصور والفيديو والمحتوى البصري', en: 'Enriching Pages with Images & Video' },
            practice: { ar: 'تنسيق المعارض البصرية والمحتوى التعليمي', en: 'Formatting media galleries & balanced layouts' },
          },
          {
            number: 6,
            title: { ar: 'النماذج التفاعلية ونشر الموقع بأمان', en: 'Interactive Forms & Safe Website Publishing' },
            practice: { ar: 'إضافة نموذج استطلاع رأي ومراجعة الموقع قبل النشر', en: 'Embedding a feedback poll & pre-publish review' },
          },
        ],
      },
      {
        id: 'g5-u3',
        order: '03',
        title: { ar: 'ابتكار منتجات بالذكاء الاصطناعي', en: 'AI Product Creation' },
        englishSubtitle: 'AI Product Creation',
        summary: {
          ar: 'يتعلم الطالب كيف يستعين بأدوات الذكاء الاصطناعي كشريك في العصف الذهني لتحويل فكرته إلى نموذج منتج رقمي حقيقي وتطويره.',
          en: 'Students use age-appropriate AI tools as brainstorming partners to transform an idea into a tested digital product prototype.',
        },
        highlights: [
          { ar: 'استخدام أدوات الذكاء الاصطناعي لتوليد وتنظيم الأفكار', en: 'Using AI tools to brainstorm & structure product ideas' },
          { ar: 'تحويل الفكرة إلى نموذج منتج رقمي ملموس', en: 'Turning a concept into a clickable product prototype' },
          { ar: 'تجربة المنتج وجمع الملاحظات وتحسينه', en: 'User-testing the prototype & refining weak spots' },
        ],
        unitProject: { ar: 'نموذج منتج رقمي مدعوم بتخطيط ذكي وتجربة مستخدم محسّنة', en: 'Tested digital product prototype improved through feedback' },
        lessons: [
          {
            number: 7,
            title: { ar: 'توليد الأفكار وحل المشكلات بمساعدة الذكاء الاصطناعي', en: 'Idea Generation & Problem Discovery with AI' },
            practice: { ar: 'تحديد مشكلة يومية واستخدام أدوات ذكية لاقتراح حلول', en: 'Spotting everyday problems & brainstorming concepts' },
          },
          {
            number: 8,
            title: { ar: 'تحويل الفكرة إلى نموذج منتج رقمي', en: 'Turning the Idea into a Digital Product Prototype' },
            practice: { ar: 'بناء النسخة الأولى من التطبيق أو الموقع المرئي', en: 'Building v1 of the visual app or web product' },
          },
          {
            number: 9,
            title: { ar: 'اختبار المنتج وتحسين تجربة المستخدم', en: 'Testing & Improving the Product' },
            practice: { ar: 'تجربة المنتج مع الزملاء وتنفيذ تحسينات ملموسة', en: 'Gathering peer feedback & iterating on usability' },
          },
        ],
      },
    ],
    projectExamples: [
      { ar: 'تطبيق No-Code لتنظيم جدول المذاكرة والمهام الأسبوعية', en: 'No-Code weekly study planner & habit tracker app' },
      { ar: 'موقع إلكتروني تفاعلي لاستكشاف الفضاء أو حماية البيئة', en: 'Interactive space exploration or eco-awareness website' },
      { ar: 'نموذج منتج رقمي لمكتبة فصل تفاعلية مع نموذج اقتراح كتب', en: 'Classroom book-club digital product with recommendation form' },
    ],
    graduationProject: {
      ar: 'تطبيق أو موقع إلكتروني متكامل (No-Code) يخدم فكرة واضحة أو يعالج مشكلة محددة في حياة الطالب أو مدرسته.',
      en: 'A complete No-Code app or website serving a clear purpose or solving a real need in the student’s school or daily life.',
    },
    yearOutcome: {
      ar: 'يمتلك الطالب عقلية «صانع المنتج الرقمي» — قادر على تخطيط وبناء ونشر تطبيقات ومواقع مرئية مفيدة وتحسينها باستقلالية ووعي.',
      en: 'Students gain a true digital product mindset—capable of planning, building, publishing, and improving useful visual apps and websites.',
    },
    parentComparison: {
      mindset: { ar: 'من صانع ألعاب إلى مطور منتجات رقمية', en: 'From game maker to digital product builder' },
      tools: { ar: 'أدوات No-Code مرئية + منشئ مواقع + أدوات ذكاء اصطناعي مساعدة', en: 'Visual No-Code builders + Website tools + AI ideation helpers' },
      output: { ar: 'تطبيقات مرئية ومواقع إلكترونية ونماذج منتجات', en: 'Visual apps, published websites & product prototypes' },
      independence: { ar: 'تخطيط مستقل واختبار المنتج وتحسينه ذاتيًا', en: 'Independent planning, user testing & iteration' },
    },
  },
  {
    id: 'grade6',
    numeric: '06',
    shortLabel: { ar: 'الصف السادس', en: 'Grade 6' },
    title: { ar: 'الصف السادس الابتدائي', en: 'Grade 6' },
    stageName: 'Future Innovators',
    motto: { ar: 'فكر بذكاء، ابتكر حلولًا.', en: 'Think Smart, Invent Solutions.' },
    heroStepLabel: { ar: 'الصف السادس · Future Innovators', en: 'Grade 6 · Future Innovators' },
    heroAction: { ar: 'ابتكر حلًا ذكيًا', en: 'Invent a Smart Solution' },
    accentHex: '#34D399',
    accentTextClass: 'text-emerald-300',
    accentBgSoftClass: 'bg-emerald-500/12',
    accentBorderClass: 'border-emerald-400/35',
    approachNote: {
      ar: 'يدمج الوعي العملي بالذكاء الاصطناعي وتصميم المساعدات الذكية مع الروبوتات والحساسات لابتكار حلول لمشكلات حقيقية.',
      en: 'Unites practical AI literacy, smart assistant design, and hands-on robotics sensors to solve everyday real-world challenges.',
    },
    skills: [
      { ar: 'فهم آلية عمل الذكاء الاصطناعي والنماذج اللغوية بوعي', en: 'Understanding how AI & language models work responsibly' },
      { ar: 'كتابة التعليمات الذكية (Prompting) بوضوح ودقة', en: 'Crafting clear, structured smart prompts (Prompting)' },
      { ar: 'تصميم واختبار مساعد ذكي لمهمة محددة', en: 'Designing & refining a task-focused AI assistant' },
      { ar: 'فهم الحساسات والمتحكمات والأنظمة الذكية التفاعلية', en: 'Working with sensors, microcontrollers & smart systems' },
      { ar: 'ابتكار حل ذكي متكامل يعالج مشكلة من الحياة اليومية', en: 'Inventing end-to-end smart solutions for daily life' },
    ],
    units: [
      {
        id: 'g6-u1',
        order: '01',
        title: { ar: 'أدوات الذكاء الاصطناعي ومحاكاة المحادثة الذكية', en: 'AI Tools & ChatGPT Simulation' },
        englishSubtitle: 'AI Tools & ChatGPT Simulation',
        summary: {
          ar: 'يتعرف الطالب على كيفية عمل النماذج اللغوية، ويتقن فن كتابة التعليمات الذكية (Prompting)، ويصمم تجربة محادثة تحاكي المساعد الذكي.',
          en: 'Students demystify language models, master structured prompting, and design an interactive conversation simulating a smart assistant.',
        },
        highlights: [
          { ar: 'التعرف على الذكاء الاصطناعي والنماذج اللغوية وحدودها', en: 'Understanding AI, language models & their boundaries' },
          { ar: 'تعلم كتابة التعليمات الذكية Prompting بخطوات منظمة', en: 'Learning structured, effective Prompting techniques' },
          { ar: 'تصميم تجربة محادثة تحاكي المساعد الذكي', en: 'Designing a conversational flow simulating an AI helper' },
        ],
        unitProject: { ar: 'نموذج محاكاة لمحادثة ذكية تفاعلية مع دليل أوامر منظم', en: 'Interactive AI Chat Simulation & Structured Prompt Guide' },
        lessons: [
          {
            number: 1,
            title: { ar: 'كيف يفهم الذكاء الاصطناعي أسئلتنا؟', en: 'How Do AI & Language Models Respond?' },
            practice: { ar: 'تجارب عملية توضح نقاط القوة وحدود الذكاء الاصطناعي', en: 'Guided experiments exploring AI strengths & limits' },
          },
          {
            number: 2,
            title: { ar: 'مهارة كتابة التعليمات الذكية (Prompting)', en: 'The Craft of Smart Prompting' },
            practice: { ar: 'تحويل سؤال غامض إلى تعليمة دقيقة تحقق نتيجة عالية الجودة', en: 'Refining vague questions into clear, structured prompts' },
          },
          {
            number: 3,
            title: { ar: 'تصميم تجربة محادثة تحاكي المساعد الذكي', en: 'Designing a Smart Assistant Chat Simulation' },
            practice: { ar: 'بناء سيناريو حوار ذكي يجيب ويوجه المستخدم بوضوح', en: 'Building a helpful simulated conversation flow' },
          },
        ],
      },
      {
        id: 'g6-u2',
        order: '02',
        title: { ar: 'تطوير المساعد الذكي', en: 'AI Assistant Development' },
        englishSubtitle: 'AI Assistant Development',
        summary: {
          ar: 'ينتقل الطالب من الاستخدام إلى التصميم: يحدد مشكلة واقعية، ويبني مساعدًا ذكيًا لمهمة محددة باستخدام أدوات ونماذج جاهزة ثم يطوّر استجاباته.',
          en: 'Students move from user to creator: identifying a problem, designing a focused AI assistant using accessible tools, and improving its responses.',
        },
        highlights: [
          { ar: 'تحديد مشكلة حقيقية يمكن للمساعد الذكي تسهيل حلها', en: 'Identifying a real task where an assistant adds value' },
          { ar: 'تصميم مساعد ذكي لمهمة محددة باستخدام أدوات أو نماذج جاهزة', en: 'Building a task-specific assistant using ready-made tools' },
          { ar: 'تجربة المساعد وتطوير دقة وأسلوب استجابته', en: 'Testing responses & improving clarity, tone & accuracy' },
        ],
        unitProject: { ar: 'مساعد ذكي مخصص (مثل مساعد المذاكرة أو مرشد الأنشطة المدرسية)', en: 'Custom Task Assistant (e.g., Study Coach or Activity Guide)' },
        lessons: [
          {
            number: 4,
            title: { ar: 'اختيار المشكلة وتحديد دور المساعد الذكي', en: 'Picking a Real Problem & Defining Assistant Scope' },
            practice: { ar: 'كتابة بطاقة مهمة واضحة للمساعد وحدود إجاباته', en: 'Drafting the assistant’s role, rules & safety guardrails' },
          },
          {
            number: 5,
            title: { ar: 'بناء المساعد الذكي بأدوات ونماذج جاهزة', en: 'Building the Assistant with Accessible Tools' },
            practice: { ar: 'إعداد التعليمات والأمثلة وتجربة السيناريوهات', en: 'Configuring instructions, examples & core workflows' },
          },
          {
            number: 6,
            title: { ar: 'اختبار الاستجابات وتطوير الذكاء التفاعلي', en: 'Testing & Refining Assistant Responses' },
            practice: { ar: 'اكتشاف الأخطاء وتحسين دقة الإجابات ووضوحها', en: 'Spotting gaps & refining response quality and accuracy' },
          },
        ],
      },
      {
        id: 'g6-u3',
        order: '03',
        title: { ar: 'الروبوتات والحلول الذكية', en: 'Robotics & Smart Solutions' },
        englishSubtitle: 'Robotics & Smart Solutions',
        summary: {
          ar: 'يربط الطالب العالم الرقمي بالعالم الواقعي عبر الحساسات والمتحكمات التعليمية لتصميم واختبار نموذج إنذار ذكي أو منزل ذكي مصغّر.',
          en: 'Students bridge digital logic with the physical world using sensors and microcontrollers to build and test a smart alarm or miniature smart home.',
        },
        highlights: [
          { ar: 'التعرف على الحساسات والمتحكمات ومبدأ الاستشعار والاستجابة', en: 'Understanding sensors, microcontrollers & sense-act logic' },
          { ar: 'تصميم نماذج ذكية بسيطة تعالج مواقف يومية', en: 'Designing simple smart prototypes for everyday needs' },
          { ar: 'تنفيذ نموذج إنذار أو منزل ذكي واختباره عمليًا', en: 'Building & testing a smart alarm or smart home model' },
        ],
        unitProject: { ar: 'نموذج عملي لمنزل ذكي أو نظام إنذار بالحساسات', en: 'Working Smart Home or Sensor-Driven Alarm Prototype' },
        lessons: [
          {
            number: 7,
            title: { ar: 'عالم الحساسات والمتحكمات الذكية', en: 'Exploring Sensors & Smart Microcontrollers' },
            practice: { ar: 'التعرف على حساسات الضوء والحركة والمسافة وطريقة استجابتها', en: 'Testing light, motion & distance sensor triggers' },
          },
          {
            number: 8,
            title: { ar: 'تصميم دائرة ونموذج ذكي بسيط', en: 'Designing a Simple Smart System Model' },
            practice: { ar: 'تخطيط استجابة الإضاءة أو الإنذار تلقائيًا عند تغير البيئة', en: 'Mapping automatic lighting or alert responses' },
          },
          {
            number: 9,
            title: { ar: 'تنفيذ واختبار نموذج منزل ذكي أو نظام إنذار', en: 'Building & Testing a Smart Home or Alarm Model' },
            practice: { ar: 'تجميع النموذج واختبار حساسيته وعرض فائدته الواقعية', en: 'Assembling, testing reliability & pitching real-world value' },
          },
        ],
      },
    ],
    projectExamples: [
      { ar: 'مساعد مذاكرة ذكي يشرح المفاهيم العلمية بأسلوب مبسط مع أسئلة مراجعة', en: 'Smart study companion that simplifies science topics with quick checks' },
      { ar: 'نموذج منزل ذكي يتحكم تلقائيًا بالإضاءة لتوفير الطاقة عند غياب الحركة', en: 'Energy-saving smart home model with automated motion lighting' },
      { ar: 'نظام إنذار ذكي ينبّه عند الاقتراب من منطقة محظورة أو نسيان الباب مفتوحًا', en: 'Smart alert prototype warning when a door is left open' },
    ],
    graduationProject: {
      ar: 'حل ذكي متكامل (مساعد ذكي أو نموذج منزل/إنذار ذكي) يعالج مشكلة حقيقية من الحياة اليومية.',
      en: 'An integrated smart solution—either a purpose-built AI assistant or a sensor-based smart prototype—solving a real everyday problem.',
    },
    yearOutcome: {
      ar: 'يتخرج الطالب بعقلية «مبتكر المستقبل» — قادر على تحليل المشكلات، وتوجيه الذكاء الاصطناعي بوعي، وبناء حلول ذكية تجمع بين البرمجيات والحساسات.',
      en: 'Students graduate as true Future Innovators—able to analyze problems, direct AI responsibly, and build smart solutions bridging software and sensors.',
    },
    parentComparison: {
      mindset: { ar: 'من مطور منتجات إلى مبتكر حلول ذكية', en: 'From product builder to smart-solution innovator' },
      tools: { ar: 'أدوات الذكاء الاصطناعي + Prompting + حساسات ومتحكمات تعليمية', en: 'AI tools & Prompting + Educational sensors & microcontrollers' },
      output: { ar: 'مساعدات ذكية ونماذج منازل وأنظمة إنذار ذكية', en: 'AI assistants, smart home & smart alert prototypes' },
      independence: { ar: 'ابتكار حلول لمشكلات واقعية وتقييمها وتقديمها باحترافية', en: 'Solving real-world problems, evaluating & pitching confidently' },
    },
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'interactive-game',
    gradeId: 'grade4',
    gradeLabel: { ar: 'الصف الرابع · Junior Creators', en: 'Grade 4 · Junior Creators' },
    category: { ar: 'لعبة تفاعلية', en: 'Interactive Game' },
    title: { ar: 'مغامرة الجزر المعلّقة', en: 'Sky Island Explorer' },
    summary: {
      ar: 'نموذج توضيحي للعبة منصات ثنائية الأبعاد يصمم فيها الطفل الشخصية، المستويات المتدرجة، عداد النقاط، ونظام التحديات.',
      en: 'Conceptual model of a 2D adventure game where students craft their hero, multi-stage levels, star scoring, and playful obstacles.',
    },
    image: '/src/assets/images/project_interactive_game_1796624405380.jpg',
    imageAlt: {
      ar: 'نموذج تصوري للعبة مغامرات ثنائية الأبعاد مع شخصية ومستويات ونقاط على جهاز لوحي',
      en: 'Conceptual 2D adventure platformer game with explorer character, levels, and score hearts on a tablet',
    },
    tools: { ar: 'بيئة Scratch المرئية + محرر الشخصيات والخلفيات', en: 'Scratch Visual Studio + Sprite & Backdrop Editor' },
    studentRole: {
      ar: 'يصمم قواعد اللعبة، يرسم أو يعدل الشخصيات، يربط حركة اللاعب بالنتائج والمؤثرات الصوتية، ويختبر توازن الصعوبة.',
      en: 'Designs game rules, customizes sprites and backdrops, wires movement to scores and sound effects, and balances difficulty.',
    },
    learningGoals: [
      { ar: 'تطبيق التفكير المنطقي والشروط والحلقات بطريقة مرئية ممتعة', en: 'Applying logical conditions and loops visually' },
      { ar: 'بناء مستويات متدرجة تكافئ اللاعب وتحافظ على التشويق', en: 'Structuring progressive levels & reward loops' },
      { ar: 'اختبار اللعبة وتصحيح الأخطاء المنطقية خطوة بخطوة', en: 'Playtesting and debugging interaction logic' },
    ],
  },
  {
    id: 'quiz-app',
    gradeId: 'grade4',
    gradeLabel: { ar: 'الصف الرابع · Junior Creators', en: 'Grade 4 · Junior Creators' },
    category: { ar: 'تطبيق مسابقات', en: 'Quiz App' },
    title: { ar: 'تحدي المعرفة الصوتي', en: 'Audio Knowledge Challenge' },
    summary: {
      ar: 'نموذج تصوري لتطبيق مسابقات تفاعلي بواجهة مبهجة وأزرار ملونة، يعرض التقدم والنتيجة النهائية مع مؤثرات صوتية تشجيعية.',
      en: 'Conceptual model of a cheerful interactive quiz app featuring multi-choice tiles, live progress tracking, scoreboards, and audio cues.',
    },
    image: '/src/assets/images/project_quiz_app_1796624403828.jpg',
    imageAlt: {
      ar: 'نموذج تصوري لتطبيق مسابقات تفاعلي بأزرار إجابة ملونة وشريط تقدم ومؤثر صوتي',
      en: 'Conceptual interactive quiz app interface with four colorful answer tiles, progress bar, trophy, and audio icon',
    },
    tools: { ar: 'أدوات تصميم الواجهات والتنقل المرئي والصوت', en: 'Visual Screen Builder, Buttons & Audio Blocks' },
    studentRole: {
      ar: 'يكتب الأسئلة، يصمم شاشات البداية والأسئلة والنتائج، ويضيف التنقل السلس والتفاعل الصوتي لكل إجابة.',
      en: 'Authors questions, lays out start/question/result screens, connects navigation, and adds audio feedback.',
    },
    learningGoals: [
      { ar: 'فهم كيفية تنقل المستخدم بين شاشات التطبيق بوضوح', en: 'Understanding intuitive multi-screen user navigation' },
      { ar: 'تصميم أزرار ورسائل فورية تساعد المستخدم على الفهم', en: 'Designing responsive buttons and instant visual feedback' },
      { ar: 'دمج الصوت والنتائج لرفع التفاعل والمتعة التعليمية', en: 'Combining sound effects and scoring to boost engagement' },
    ],
  },
  {
    id: 'student-website',
    gradeId: 'grade5',
    gradeLabel: { ar: 'الصف الخامس · Young Developers', en: 'Grade 5 · Young Developers' },
    category: { ar: 'موقع إلكتروني', en: 'Website' },
    title: { ar: 'بوابة مستكشفي الفضاء', en: 'Cosmos Explorers Portal' },
    summary: {
      ar: 'نموذج تصوري لموقع معرفي يُبنى بالكامل بأدوات مرئية (No-Code)، يضم بطاقات الكواكب ومعرض صور ونموذجًا تفاعليًا للزوار.',
      en: 'Conceptual model of a visual No-Code discovery website featuring planet cards, a media gallery, and an interactive visitor form.',
    },
    image: '/src/assets/images/project_student_website_1796624407070.jpg',
    imageAlt: {
      ar: 'نموذج تصوري لموقع إلكتروني علمي عن الفضاء والكواكب معروض على شاشة حاسوب محمول',
      en: 'Conceptual space discovery website displayed cleanly on a laptop screen with planet cards and gallery',
    },
    tools: { ar: 'أدوات بناء المواقع المرئية (No-Code) والنماذج التفاعلية', en: 'Visual No-Code Website Builder & Interactive Forms' },
    studentRole: {
      ar: 'ينظم محتوى الصفحات، يختار الصور والفيديوهات المناسبة، يضيف نموذج اقتراحات تفاعلي، ويراجع التصميم قبل النشر.',
      en: 'Structures page hierarchy, curates images and videos, embeds a visitor form, and reviews layout before publishing.',
    },
    learningGoals: [
      { ar: 'تنظيم المعلومات بصريًا في صفحات مترابطة وسهلة التصفح', en: 'Organizing content visually across coherent pages' },
      { ar: 'إثراء الموقع بالوسائط المتعددة والنماذج التفاعلية دون تعقيد برمجي', en: 'Enriching web pages with media and forms without raw code' },
      { ar: 'تعلم خطوات مراجعة المنتج الرقمي ونشره بشكل آمن', en: 'Practicing quality review and safe web publishing' },
    ],
  },
  {
    id: 'ai-assistant',
    gradeId: 'grade6',
    gradeLabel: { ar: 'الصف السادس · Future Innovators', en: 'Grade 6 · Future Innovators' },
    category: { ar: 'مساعد ذكي', en: 'Smart AI Assistant' },
    title: { ar: 'رفيق المذاكرة الذكي', en: 'Smart Study Companion' },
    summary: {
      ar: 'نموذج تصوري لمساعد ذكي مصمم لمهمة محددة: تبسيط دروس العلوم والرياضيات بأسلوب مناسب لعمر الطالب مع التحقق من الدقة.',
      en: 'Conceptual model of a purpose-built AI study assistant that explains math and science concepts clearly with structured guidance.',
    },
    image: '/src/assets/images/project_ai_assistant_1796624408519.jpg',
    imageAlt: {
      ar: 'نموذج تصوري لواجهة مساعد مذاكرة ذكي بمحادثة منظمة وبطاقات شرح للعلوم والرياضيات',
      en: 'Conceptual smart study companion interface showing clean chat bubbles and visual science and math cards',
    },
    tools: { ar: 'أدوات محاكاة المحادثة + هندسة التعليمات الذكية (Prompting)', en: 'Chat Simulation Tools + Structured Prompting' },
    studentRole: {
      ar: 'يحدد مهمة المساعد، يصوغ التعليمات وقواعد الأمان، يختبر الإجابات على أسئلة حقيقية، ويطوّر أسلوب الشرح.',
      en: 'Defines assistant scope, writes clear instructions and guardrails, tests real study questions, and refines answers.',
    },
    learningGoals: [
      { ar: 'صياغة تعليمات دقيقة (Prompts) توجه المساعد نحو الهدف', en: 'Crafting precise prompts that keep the assistant focused' },
      { ar: 'اكتشاف الأخطاء والتحقق من صحة المعلومات التي ينتجها الذكاء الاصطناعي', en: 'Fact-checking AI outputs and spotting mistakes' },
      { ar: 'تصميم تجربة محادثة مفيدة وآمنة ومناسبة للعمر', en: 'Designing helpful, age-appropriate conversational experiences' },
    ],
  },
  {
    id: 'smart-home',
    gradeId: 'grade6',
    gradeLabel: { ar: 'الصف السادس · Future Innovators', en: 'Grade 6 · Future Innovators' },
    category: { ar: 'نموذج منزل ذكي', en: 'Smart Home Prototype' },
    title: { ar: 'المنزل البيئي الذكي', en: 'Eco-Smart Home Model' },
    summary: {
      ar: 'نموذج تصوري مصغّر لمنزل ذكي يعتمد على الحساسات والمتحكمات التعليمية للتحكم في الإضاءة التلقائية وتوفير الطاقة والإنذار المبكر.',
      en: 'Conceptual tabletop model of a smart home using educational sensors and a microcontroller for automatic lighting, energy saving, and alerts.',
    },
    image: '/src/assets/images/project_smart_home_1796624408583.jpg',
    imageAlt: {
      ar: 'نموذج مصغر لمنزل ذكي خشبي مزود بحساس مسافة ولوح شمسي صغير ومتحكم تعليمي وإضاءة داخلية',
      en: 'Tabletop wooden educational smart home model equipped with microcontroller, ultrasonic sensor, mini solar panel, and warm interior LEDs',
    },
    tools: { ar: 'متحكم تعليمي + حساسات مسافة وضوء + مصابيح LED مصغّرة', en: 'Educational Microcontroller + Distance/Light Sensors + Mini LEDs' },
    studentRole: {
      ar: 'يحدد المشكلة اليومية (مثل إهدار الكهرباء أو الأمان)، يربط الحساس بالاستجابة، ويجرب النموذج عمليًا ويطور أداءه.',
      en: 'Identifies an everyday need (energy saving or alerts), maps sensor inputs to actions, and tests the physical prototype.',
    },
    learningGoals: [
      { ar: 'فهم علاقة المدخلات (الحساسات) بالمعالجة والمخرجات (الاستجابة)', en: 'Understanding input-process-output sensor logic' },
      { ar: 'تحويل فكرة هندسية إلى نموذج ملموس قابل للاختبار', en: 'Turning an engineering idea into a testable physical model' },
      { ar: 'ربط التكنولوجيا بحل مشكلات واقعية مثل ترشيد الطاقة والأمان', en: 'Applying technology to real-life energy and safety challenges' },
    ],
  },
];

export const PARENT_OUTCOMES: ParentOutcome[] = [
  {
    id: 'logic',
    index: '01',
    title: { ar: 'التفكير المنطقي', en: 'Logical Thinking' },
    description: {
      ar: 'يتعلم الطفل تحليل أي فكرة إلى خطوات مرتبة وواضحة وفهم العلاقة بين السبب والنتيجة.',
      en: 'Children learn to break ideas into clear, ordered steps and understand cause-and-effect.',
    },
  },
  {
    id: 'creativity',
    index: '02',
    title: { ar: 'الإبداع والابتكار', en: 'Creativity & Innovation' },
    description: {
      ar: 'مساحة حرة لتخيل شخصيات وأفكار جديدة وتحويل الخيال إلى تصميمات وتجارب فريدة.',
      en: 'Room to imagine original stories, designs, and solutions—turning curiosity into real creations.',
    },
  },
  {
    id: 'problem-solving',
    index: '03',
    title: { ar: 'حل المشكلات', en: 'Problem Solving' },
    description: {
      ar: 'التعامل الهادئ مع الأخطاء كجزء طبيعي من التعلم، واكتشاف أسباب المشكلة وتجربة بدائل ذكية.',
      en: 'Treating mistakes calmly as part of discovery—diagnosing issues and testing smarter alternatives.',
    },
  },
  {
    id: 'planning',
    index: '04',
    title: { ar: 'التصميم والتخطيط', en: 'Design & Planning' },
    description: {
      ar: 'قبل البدء بالتنفيذ، يتدرب الطالب على رسم الفكرة وتنظيم الشاشات وتحديد خطوات العمل.',
      en: 'Before building, students sketch concepts, structure screens, and organize milestones.',
    },
  },
  {
    id: 'ai-awareness',
    index: '05',
    title: { ar: 'استخدام أدوات الذكاء الاصطناعي بوعي', en: 'Mindful Use of AI Tools' },
    description: {
      ar: 'لا يستخدم الذكاء الاصطناعي للنسخ، بل كأداة مساعدة للتفكير مع التحقق من دقة نتائجه والالتزام بالأمان.',
      en: 'Using AI not for shortcuts, but as a guided thinking tool—paired with fact-checking and safe boundaries.',
    },
  },
  {
    id: 'confidence',
    index: '06',
    title: { ar: 'الثقة في عرض الأفكار', en: 'Confidence in Presenting Ideas' },
    description: {
      ar: 'كل وحدة وكل عام ينتهي بعرض عملي يشرح فيه الطفل فكرته وكيف بناها أمام المعلم والزملاء.',
      en: 'Every unit and year concludes with a showcase where your child explains their creation clearly.',
    },
  },
  {
    id: 'tangible',
    index: '07',
    title: { ar: 'تحويل الأفكار إلى مشروعات ملموسة', en: 'Turning Ideas into Tangible Projects' },
    description: {
      ar: 'النتيجة ليست أوراق حفظ، بل ألعاب وتطبيقات ومواقع ونماذج ذكية يفتخر بها الطفل وأسرته.',
      en: 'Outcomes are never rote worksheets—they are working games, apps, websites, and smart models to be proud of.',
    },
  },
];

export const TEACHING_PILLARS: { index: string; title: LocalizedText; detail: LocalizedText }[] = [
  {
    index: '01',
    title: { ar: 'كل درس يتضمن مهارة عملية', en: 'Every lesson builds a practical skill' },
    detail: {
      ar: 'تبدأ الحصة بمفهوم قصير وواضح، يليها تطبيق عملي مباشر يرى الطالب أثره فورًا على مشروعه.',
      en: 'Each session pairs a concise concept with immediate hands-on application students see working right away.',
    },
  },
  {
    index: '02',
    title: { ar: 'كل وحدة تنتهي بمشروع', en: 'Every unit concludes with a project' },
    detail: {
      ar: 'بعد كل 3 دروس، يجمع الطالب مهارات الوحدة في منتج مصغّر متكامل يرسّخ الفهم ويقيس التقدم.',
      en: 'Every 3 lessons culminate in a focused mini-project that consolidates skills and makes progress visible.',
    },
  },
  {
    index: '03',
    title: { ar: 'كل سنة تنتهي بمشروع تخرج', en: 'Every year ends with a graduation capstone' },
    detail: {
      ar: 'مشروع ختامي يختار فيه الطالب فكرته الخاصة ويطبق كل ما تعلمه خلال العام في منتج يعتز بعرضه.',
      en: 'A signature capstone where each student chooses an original idea and applies their full-year toolkit.',
    },
  },
  {
    index: '04',
    title: { ar: 'الطالب شريك في التفكير والتصميم والتنفيذ والعرض', en: 'Students own thinking, design, building & presenting' },
    detail: {
      ar: 'دور المعلم هو التوجيه وطرح الأسئلة المحفزة، بينما يقود الطالب رحلة الابتكار من الورقة الأولى حتى العرض النهائي.',
      en: 'Educators guide and mentor while students take ownership from first sketch through final showcase.',
    },
  },
];

export const ASSESSMENT_RUBRIC: RubricCriterion[] = [
  {
    id: 'execution',
    title: { ar: 'تنفيذ المشروع', en: 'Project Execution' },
    weight: 30,
    description: {
      ar: 'اكتمال العناصر الأساسية للمشروع وعمله بشكل صحيح ومترابط دون أعطال تعيق الاستخدام.',
      en: 'Completeness of core features and reliable functionality across screens, levels, or sensors.',
    },
    indicators: [
      { ar: 'تطبيق المهارات المستهدفة في الوحدة بدقة', en: 'Accurate application of unit skills' },
      { ar: 'عمل الأزرار والتفاعلات أو الحساسات بسلاسة', en: 'Smooth operation of interactions or sensors' },
    ],
  },
  {
    id: 'problem-solving',
    title: { ar: 'التفكير وحل المشكلات', en: 'Thinking & Problem Solving' },
    weight: 25,
    description: {
      ar: 'وضوح المنطق المتبع في بناء الحل، والقدرة على اكتشاف الأخطاء وتعديلها بأسلوب منظم.',
      en: 'Clear logical flow, structured planning, and the ability to troubleshoot and refine bugs.',
    },
    indicators: [
      { ar: 'تسلسل منطقي واضح بين الخطوات', en: 'Clear logical sequence of steps' },
      { ar: 'معالجة التحديات وتحسين المشروع بعد التجربة', en: 'Resolving issues discovered during testing' },
    ],
  },
  {
    id: 'design',
    title: { ar: 'جودة التصميم', en: 'Design Quality' },
    weight: 20,
    description: {
      ar: 'تنظيم الشاشات، وضوح الخطوط والألوان، وسهولة فهم المستخدم لكيفية التفاعل مع المشروع.',
      en: 'Clean visual layout, readable hierarchy, balanced colors, and effortless usability.',
    },
    indicators: [
      { ar: 'ترتيب واضح ومريح للعناصر البصرية', en: 'Clean, uncluttered visual arrangement' },
      { ar: 'سهولة الاستخدام والتنقل للمستخدم الجديد', en: 'Intuitive navigation for a first-time user' },
    ],
  },
  {
    id: 'creativity',
    title: { ar: 'الإبداع والتطوير', en: 'Creativity & Enhancement' },
    weight: 15,
    description: {
      ar: 'إضافة لمسة شخصية مميزة، فكرة مبتكرة، أو تطوير إضافي يتجاوز النسخة التقليدية.',
      en: 'Original ideas, personal creative touches, or thoughtful features beyond the basic template.',
    },
    indicators: [
      { ar: 'أصالة الفكرة وتفرد التصميم الشخصي', en: 'Original concept & personal style' },
      { ar: 'إضافة تحسينات ذكية تزيد قيمة المشروع', en: 'Thoughtful extras that elevate user value' },
    ],
  },
  {
    id: 'presentation',
    title: { ar: 'العرض وشرح الفكرة', en: 'Presentation & Pitch' },
    weight: 10,
    description: {
      ar: 'قدرة الطالب على تقديم مشروعه بوضوح، شرح المشكلة التي يعالجها، والإجابة عن الأسئلة بثقة.',
      en: 'Clearly introducing the project, explaining the problem it solves, and answering questions confidently.',
    },
    indicators: [
      { ar: 'توضيح فكرة المشروع والهدف منه باختصار', en: 'Clear summary of purpose and audience' },
      { ar: 'استعراض عملي واثق لمميزات المشروع', en: 'Confident live demonstration of key features' },
    ],
  },
];

export const SAFETY_PILLARS: SafetyPillar[] = [
  {
    id: 'privacy',
    index: '01',
    title: { ar: 'حماية البيانات الشخصية', en: 'Protecting Personal Data' },
    description: {
      ar: 'يدرك الطالب قيمة بياناته الشخصية ويتعلم استخدام أسماء مستعارة آمنة وحسابات تعليمية مخصصة داخل الأدوات الرقمية.',
      en: 'Students learn why personal data matters and practice using safe classroom profiles and privacy-first habits.',
    },
  },
  {
    id: 'no-sharing',
    index: '02',
    title: { ar: 'عدم مشاركة المعلومات الخاصة', en: 'Never Sharing Private Information' },
    description: {
      ar: 'قاعدة واضحة في كل مشروع: ممنوع إدخال أو نشر العنوان المنزلي، رقم الهاتف، الصور الشخصية، أو كلمات المرور في أي تطبيق أو محادثة.',
      en: 'A clear rule across every project: never enter home addresses, phone numbers, personal photos, or passwords in any app or chat.',
    },
  },
  {
    id: 'verify-ai',
    index: '03',
    title: { ar: 'التحقق من صحة نتائج الذكاء الاصطناعي', en: 'Fact-Checking AI Outputs' },
    description: {
      ar: 'يتدرب الطالب على التعامل النقدي مع إجابات الذكاء الاصطناعي، وفهم أنها قد تخطئ أحيانًا، ومراجعتها مع المعلم والمصادر الموثوقة.',
      en: 'Students practice critical thinking—knowing AI can make mistakes and verifying facts with teachers and trusted sources.',
    },
  },
  {
    id: 'age-appropriate',
    index: '04',
    title: { ar: 'استخدام أدوات مناسبة للعمر وتحت إشراف', en: 'Age-Appropriate Supervised Tools' },
    description: {
      ar: 'جميع البيئات المختارة (Scratch، أدوات No-Code، محاكاة الذكاء الاصطناعي، الحساسات التعليمية) منتقاة لتناسب الفئة العمرية وتعمل تحت إشراف تربوي.',
      en: 'Every platform—Scratch, visual No-Code builders, AI simulations, and robotics kits—is age-appropriate and educator-supervised.',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'prior-experience',
    question: {
      ar: 'هل الطفل يحتاج إلى خبرة سابقة؟',
      en: 'Does my child need any prior experience?',
    },
    answer: {
      ar: 'لا يحتاج الطفل إلى أي خبرة برمجية أو تقنية سابقة. المنهج مصمم بتدرج مريح يبدأ من أساسيات التفكير البصري والتصميم خطوة بخطوة، بحيث يندمج الطفل من الحصة الأولى ويشعر بالإنجاز سريعًا.',
      en: 'No prior coding or technical experience is required. The curriculum ramps smoothly from visual thinking and basic design step by step so every child feels successful from lesson one.',
    },
  },
  {
    id: 'coding-based',
    question: {
      ar: 'هل المنهج يعتمد على كتابة الأكواد؟',
      en: 'Does the curriculum rely on writing raw code?',
    },
    answer: {
      ar: 'لا. المحور الأساسي في المنهج هو تحويل الفكرة إلى منتج وحل ذكي، وليس حفظ أوامر برمجية معقدة. يعتمد الصف الرابع على الكتل المرئية في Scratch، ويعتمد الصف الخامس بالكامل على أدوات No-Code والسحب والإفلات دون Python أو HTML أو Full Stack، بينما يركز الصف السادس على التعليمات الذكية (Prompting) والمساعدات الذكية والحساسات التعليمية.',
      en: 'No. The focus is turning ideas into real products and smart solutions—not memorizing syntax. Grade 4 uses Scratch visual blocks, Grade 5 relies completely on No-Code drag-and-drop tools (no Python, HTML, or Full Stack required), and Grade 6 centers on smart prompting, AI assistants, and educational sensors.',
    },
  },
  {
    id: 'deliverables',
    question: {
      ar: 'ماذا سينفذ الطفل خلال السنة؟',
      en: 'What will my child actually build during the year?',
    },
    answer: {
      ar: 'خلال كل سنة دراسية يدرس الطفل 9 دروس تطبيقية موزعة على 3 وحدات، وينفذ مشروعًا عمليًا في نهاية كل وحدة، ثم يتوّج العام بمشروع تخرج كامل: لعبة تفاعلية في الصف الرابع، وتطبيق أو موقع رقمي في الصف الخامس، وحل ذكي أو نموذج منزل/مساعد ذكي في الصف السادس.',
      en: 'Each academic year includes 9 hands-on lessons across 3 units, a mini-project at the end of every unit, and a full graduation capstone: an interactive game in Grade 4, a No-Code app or website in Grade 5, and a smart AI assistant or sensor prototype in Grade 6.',
    },
  },
  {
    id: 'assessment',
    question: {
      ar: 'كيف يتم تقييم المشروعات؟',
      en: 'How are student projects evaluated?',
    },
    answer: {
      ar: 'يُقيَّم المشروع وفق نظام واضح من 5 معايير متوازنة: تنفيذ المشروع (30%)، التفكير وحل المشكلات (25%)، جودة التصميم (20%)، الإبداع والتطوير (15%)، والعرض وشرح الفكرة (10%). هذا يضمن تقدير الجهد والفهم والابتكار وليس مجرد النتيجة الشكلية.',
      en: 'Projects are assessed with a transparent 5-part rubric: Project Execution (30%), Thinking & Problem Solving (25%), Design Quality (20%), Creativity & Enhancement (15%), and Presentation & Pitch (10%).',
    },
  },
  {
    id: 'grade-differences',
    question: {
      ar: 'ما الفرق بين الصفوف الثلاثة؟',
      en: 'What is the difference between the three grades?',
    },
    answer: {
      ar: 'الصف الرابع (Junior Creators) يبني الأساس الإبداعي عبر صناعة الألعاب وتطبيقات المسابقات. الصف الخامس (Young Developers) ينقل الطفل لبناء منتجات رقمية مفيدة كالتطبيقات المرئية والمواقع الإلكترونية باستخدام أدوات No-Code والذكاء الاصطناعي. أما الصف السادس (Future Innovators) فيركز على ابتكار حلول ذكية لحياة الطفل اليومية عبر المساعدات الذكية والروبوتات والحساسات.',
      en: 'Grade 4 (Junior Creators) builds creative foundations through interactive games and quiz apps. Grade 5 (Young Developers) shifts to useful digital products—visual No-Code apps, websites, and AI-assisted prototypes. Grade 6 (Future Innovators) focuses on smart real-world solutions using AI assistants, prompting, and robotics sensors.',
    },
  },
  {
    id: 'ai-safety',
    question: {
      ar: 'كيف يضمن المنهج الاستخدام الآمن لأدوات الذكاء الاصطناعي؟',
      en: 'How does the curriculum ensure safe use of AI tools?',
    },
    answer: {
      ar: 'الأمان الرقمي جزء أصيل من كل وحدة؛ حيث يتدرب الطالب على عدم مشاركة أي بيانات شخصية، واستخدام أدوات مناسبة لعمره وتحت إشراف المعلم، مع تطبيق عادة التحقق من صحة المعلومات التي تقدمها أدوات الذكاء الاصطناعي وعدم الاعتماد عليها بشكل أعمى.',
      en: 'Digital safety is integrated throughout every unit. Students learn strict privacy boundaries, use educator-supervised age-appropriate tools, and practice critically fact-checking AI results rather than accepting them blindly.',
    },
  },
];
