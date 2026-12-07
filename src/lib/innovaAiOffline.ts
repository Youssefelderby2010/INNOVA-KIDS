import {
  ASSESSMENT_RUBRIC,
  Language,
  SAFETY_PILLARS,
  TEACHING_PILLARS,
} from '../data/curriculumData';
import {
  AssistantBranchId,
  AssistantMode,
  checkChildSafety,
  LessonContext,
  resolveLessonSelection,
} from './innovaAiShared';

export interface LocalGuidedReply {
  reply: string;
  suggestions: string[];
  nextStep: number;
}

const OUT_OF_CURRICULUM_KEYWORDS = [
  'python',
  'javascript',
  'c++',
  'java',
  'react',
  'sql',
  'blockchain',
  'بايثون',
  'جافاسكربت',
  'كود html',
  'فول ستاك',
  'بلوكشين',
];

export function generateLocalGuidedReply(params: {
  message: string;
  lang: Language;
  mode: AssistantMode;
  context: LessonContext;
  branchId?: AssistantBranchId;
  step: number;
}): LocalGuidedReply {
  const { message, lang, mode, context, branchId, step } = params;

  const safety = checkChildSafety(message, lang);
  if (safety.blocked && safety.reply) {
    return {
      reply: safety.reply,
      suggestions: safety.suggestions ?? [],
      nextStep: step,
    };
  }

  const { stage, unit, lesson } = resolveLessonSelection(context);
  const lowerMsg = message.toLowerCase();
  const isOutOfCurriculum = OUT_OF_CURRICULUM_KEYWORDS.some((kw) =>
    lowerMsg.includes(kw)
  );

  if (isOutOfCurriculum) {
    if (lang === 'ar') {
      return {
        reply: `ملاحظة مهمة: هذا الموضوع غير موجود ضمن المنهج الرسمي الحالي لـ ${stage.shortLabel.ar} (${stage.stageName})، لأن منهجنا يركز على التفكير والإبداع والأدوات المرئية المناسبة للعمر وليس كتابة الأكواد المعقدة.\n\nشرح عام منفصل عن المنهج: لغات البرمجة النصية تُستخدم لاحقًا في مراحل أكبر لكتابة أوامر تفصيلية للحاسوب، لكن الأساس الأهم الذي تبنيه الآن في «${lesson.title.ar}» هو التفكير المنطقي وتصميم الحلول!\n\nهل تحب نربط فكرتك بالدرس الحالي «${lesson.title.ar}»؟`,
        suggestions: [
          'اشرح لي الدرس الحالي',
          'ساعدني أصمم مشروعًا للوحدة',
          'أعطني تحديًا مناسبًا لصفي',
        ],
        nextStep: step + 1,
      };
    }
    return {
      reply: `Important note: That topic is not part of the official ${stage.shortLabel.en} (${stage.stageName}) curriculum, which focuses on creative thinking and age-appropriate visual tools rather than complex raw coding.\n\nSeparate general note: Text coding languages are learned in older grades to write detailed instructions, while the most important foundation you are building right now in "${lesson.title.en}" is logical thinking and solution design!\n\nWould you like to connect your idea to our current lesson?`,
      suggestions: [
        'Explain the current lesson',
        'Help me design a unit project',
        'Give me a challenge for my grade',
      ],
      nextStep: step + 1,
    };
  }

  if (mode === 'teacher') {
    return generateTeacherOfflineReply({
      lang,
      stage,
      unit,
      lesson,
      branchId,
      step,
    });
  }

  return generateStudentOfflineReply({
    message,
    lang,
    stage,
    unit,
    lesson,
    branchId,
    step,
  });
}

function generateStudentOfflineReply(params: {
  message: string;
  lang: Language;
  stage: ReturnType<typeof resolveLessonSelection>['stage'];
  unit: ReturnType<typeof resolveLessonSelection>['unit'];
  lesson: ReturnType<typeof resolveLessonSelection>['lesson'];
  branchId?: AssistantBranchId;
  step: number;
}): LocalGuidedReply {
  const { message, lang, stage, unit, lesson, branchId, step } = params;
  const phase = step % 3;

  // Detect student answering a quiz or challenge to give warm encouraging feedback
  const looksLikeAnswer =
    step > 0 &&
    (branchId === 'quiz_me' || branchId === 'solve_challenge') &&
    message.length > 3 &&
    !/^(اشرح|اختبر|أعطني|تحدي|explain|quiz|give me)/i.test(message);

  if (looksLikeAnswer && branchId === 'quiz_me') {
    if (lang === 'ar') {
      return {
        reply: `ممتاز جدًا على محاولتك وتفكيرك المنظم! 🌟\n\nفكرتك تقترب جدًا من جوهر الدرس ${lesson.number} («${lesson.title.ar}»)، وهو: ${lesson.practice.ar}.\n\nتلميح للتطوير: جرّب دائمًا أن تسأل نفسك «ما الخطوة الأولى التي يراها المستخدم؟ وما النتيجة التي ستحدث بعد ضغطه؟».\n\nهل أنت مستعد للسؤال التالي أو ننتقل لتصميم فكرة صغيرة؟`,
        suggestions: [
          'أعطني سؤالًا آخر في الدرس',
          'ساعدني أصمم مشروع الوحدة',
          'أعطني تلميحًا عمليًا إضافيًا',
        ],
        nextStep: step + 1,
      };
    }
    return {
      reply: `Awesome thinking and great effort! 🌟\n\nYour answer connects closely to Lesson ${lesson.number} ("${lesson.title.en}"), where we practice: ${lesson.practice.en}.\n\nQuick tip to level up: Always ask yourself, "What does the user see first, and what happens right after they interact?"\n\nReady for another question, or shall we sketch a mini project idea?`,
      suggestions: [
        'Give me another question',
        'Help me design the unit project',
        'Give me one more practical tip',
      ],
      nextStep: step + 1,
    };
  }

  switch (branchId) {
    case 'explain_lesson': {
      if (phase === 0) {
        return lang === 'ar'
          ? {
              reply: `رائع! لنبدأ خطوة بخطوة مع الدرس ${lesson.number} من ${stage.shortLabel.ar} (${unit.title.ar}):\n«${lesson.title.ar}».\n\n1. الفكرة الأساسية: ${unit.summary.ar}\n2. ماذا ستطبّق بيدك؟ ${lesson.practice.ar}.\n3. مثال سريع: تخيّل أنك المخرج الذي يقرر كيف تبدأ التجربة وكيف تستجيب للمستخدم.\n\nهل تريد أن نجرّب نشاط محاكاة سريع على هذا الدرس أم ننتقل لمشروع الوحدة؟`,
              suggestions: [
                'جرّب معي نشاط محاكاة سريع',
                'كيف يرتبط هذا الدرس بمشروع الوحدة؟',
                'اختبر فهمي بسؤال بسيط',
              ],
              nextStep: step + 1,
            }
          : {
              reply: `Great! Let’s walk step by step through Lesson ${lesson.number} in ${stage.shortLabel.en} (${unit.title.en}):\n"${lesson.title.en}".\n\n1. Big Idea: ${unit.summary.en}\n2. Hands-on Practice: ${lesson.practice.en}.\n3. Quick Picture: Imagine you are the creative director deciding what happens first and how it responds!\n\nWant to try a quick mini simulation activity, or see how it connects to the unit project?`,
              suggestions: [
                'Try a quick simulation activity',
                'How does this connect to the unit project?',
                'Quiz me with a quick question',
              ],
              nextStep: step + 1,
            };
      }
      return lang === 'ar'
        ? {
            reply: `ممتاز! نشاط محاكاة سريع (الخطوة ${phase + 1}):\nأحضر ورقة وقلمًا لمدة دقيقتين وخطّط لـ «${lesson.practice.ar}»:\n• الخطوة 1: ارسم البداية (ماذا يرى المستخدم؟).\n• الخطوة 2: حدّد التفاعل (ماذا يحدث عند الضغط أو الاستشعار؟).\n• الخطوة 3: حدّد النتيجة الممتعة!\n\nشاركني فكرتك في جملة واحدة، وإذا احتجت مساعدة إضافية يمكنك أيضًا مناقشة الرسم مع معلمك!`,
            suggestions: [
              'هذه فكرتي للخطوة الأولى...',
              'أعطني مثالًا آخر من المنهج',
              'اختبر معلوماتي الآن',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Awesome! Mini hands-on simulation (Step ${phase + 1}):\nGrab paper for 2 minutes to sketch "${lesson.practice.en}":\n• Step 1: Draw the starting screen or scene.\n• Step 2: Pick one action (click, prompt, or sensor).\n• Step 3: Decide the fun response!\n\nShare your idea in one sentence—and feel free to show your sketch to your teacher too!`,
            suggestions: [
              'Here is my first step idea...',
              'Show me another curriculum example',
              'Test my knowledge now',
            ],
            nextStep: step + 1,
          };
    }

    case 'think_innovate': {
      return lang === 'ar'
        ? {
            reply: `هيا نشغّل عقل المبتكر في ${stage.shortLabel.ar} (${stage.stageName})! 💡\nلنستخدم قاعدة «المشكلة ← الفكرة ← التجربة» المرتبطة بوحدة «${unit.title.ar}»:\n1. لاحظ موقفًا يوميًا في المدرسة أو البيت يمكن جعله أسهل أو أمتع.\n2. تخيّل كيف نستخدم مهارة «${lesson.practice.ar}» لتقديم حل بسيط.\n3. اكتب فكرتك بدون قلق — الأفكار الرائعة تبدأ صغيرة!\n\nما المجال الأقرب لاهتمامك اليوم؟`,
            suggestions: [
              'فكرة مرتبطة بالمدرسة والمذاكرة',
              'فكرة مرتبطة بالبيئة وتوفير الطاقة',
              'فكرة لعبة أو تحدي معرفي ممتع',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Let’s activate your ${stage.stageName} mindset! 💡\nLet’s use our "Problem → Idea → Prototype" loop for "${unit.title.en}":\n1. Spot one everyday moment at school or home that could be easier or more fun.\n2. Imagine using "${lesson.practice.en}" to solve it simply.\n3. Share any rough idea—great inventions start small!\n\nWhich theme excites you most today?`,
            suggestions: [
              'A school or study helper idea',
              'An eco or energy-saving idea',
              'A fun game or trivia idea',
            ],
            nextStep: step + 1,
          };
    }

    case 'discover_ai': {
      const safetyTip = SAFETY_PILLARS[step % SAFETY_PILLARS.length];
      return lang === 'ar'
        ? {
            reply: `رحلة اكتشاف الذكاء الاصطناعي بوعي 🤖:\nالذكاء الاصطناعي ليس سحرًا ولا إنسانًا؛ إنه أداة ذكية تتعلم من أنماط كثيرة لتساعدنا في التفكير وتوليد الأفكار.\n\nفي منهجنا:\n• في الصف الخامس نستخدمه كمساعد في توليد أفكار المنتجات.\n• في الصف السادس نتعلم كتابة التعليمات الذكية (Prompting) وبناء مساعد ذكي لمهمة محددة.\n\nقاعدة أمان مهمة: ${safetyTip.title.ar} — ${safetyTip.description.ar}\n\nتحب تجرّب كتابة تعليمة ذكية (Prompt) معًا الآن؟`,
            suggestions: [
              'نعم! علمني كيف أكتب تعليمة ذكية',
              'كيف أتحقق من صحة كلام الذكاء الاصطناعي؟',
              'ما قواعد الأمان الرقمي الأربعة؟',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Let’s explore AI wisely 🤖:\nAI is not magic and not a human—it is a smart tool that spots patterns to help us brainstorm and solve tasks.\n\nIn our curriculum:\n• Grade 5 uses AI as a brainstorming partner for digital products.\n• Grade 6 practices smart Prompting and building task-focused AI assistants.\n\nKey Safety Habit: ${safetyTip.title.en} — ${safetyTip.description.en}\n\nWant to practice writing a clear Smart Prompt together?`,
            suggestions: [
              'Yes! Teach me to write a smart prompt',
              'How do I fact-check AI answers?',
              'Review all 4 digital safety rules',
            ],
            nextStep: step + 1,
          };
    }

    case 'design_project': {
      return lang === 'ar'
        ? {
            reply: `ممتاز! لنصمم معًا مشروع وحدة «${unit.title.ar}» (${unit.unitProject.ar}) في 3 خطوات صغيرة:\n1. الهدف: لمن تصمم هذا المشروع؟ وما الفائدة أو المتعة التي يقدمها؟\n2. التصميم: ما أهم 3 عناصر أو شاشات سيراها المستخدم؟\n3. الاختبار: كيف ستجرب المشروع مع زميلك أو معلمك لتحسينه؟\n\nتذكّر أن مشروع التخرج لـ ${stage.shortLabel.ar} هو: ${stage.graduationProject.ar}\n\nأخبرني: ما اسم مشروعك أو فكرته الأولى؟`,
            suggestions: [
              'ساعدني أخطط الشاشة الرئيسية',
              'كيف سيُقيّم المعلم مشروعي؟',
              'أعطني 3 أمثلة لمشروعات في صفي',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Awesome! Let’s design your "${unit.title.en}" project (${unit.unitProject.en}) in 3 small steps:\n1. Purpose: Who is it for, and how does it help or entertain them?\n2. Layout: What are the 3 main screens or parts users see?\n3. Test & Improve: How will you test it with a classmate or teacher?\n\nRemember your ${stage.shortLabel.en} Graduation Capstone: ${stage.graduationProject.en}\n\nTell me your first project idea or title!`,
            suggestions: [
              'Help me plan the main screen',
              'How will my teacher grade my project?',
              'Show 3 project examples for my grade',
            ],
            nextStep: step + 1,
          };
    }

    case 'quiz_me': {
      return lang === 'ar'
        ? {
            reply: `تحدي اختبار المعلومات السريع 🎯 (${stage.shortLabel.ar} · الدرس ${lesson.number}):\nفي درس «${lesson.title.ar}»، نركّز على «${lesson.practice.ar}».\n\nالسؤال: إذا أردت أن تشرح لصديقك أول خطوة عملية تبدأ بها عند تنفيذ هذا الدرس، ماذا ستختار أولًا؟\nأ) التخطيط وتحديد الفكرة والخطوات قبل التنفيذ.\nب) البدء عشوائيًا دون تحديد الهدف.\nج) نسخ عمل جاهز دون فهمه.\n\nاكتب اختيارك مع سبب قصير من عندك!`,
            suggestions: [
              'أختار (أ) لأن التخطيط يوضح الخطوات',
              'أعطني تلميحًا قبل أن أجيب',
              'جرّب معي سؤالًا آخر أصعب قليلًا',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Quick Knowledge Check 🎯 (${stage.shortLabel.en} · Lesson ${lesson.number}):\nIn "${lesson.title.en}", we practice: ${lesson.practice.en}.\n\nQuestion: If you explain the smartest FIRST step before building, which would you pick?\nA) Plan the idea and steps before building.\nB) Jump in randomly with no goal.\nC) Copy something without understanding it.\n\nReply with your choice and a short reason!`,
            suggestions: [
              'I pick A because planning clarifies every step',
              'Give me a small hint first',
              'Try a slightly trickier question',
            ],
            nextStep: step + 1,
          };
    }

    case 'solve_challenge': {
      return lang === 'ar'
        ? {
            reply: `تحدي المبتكر الصغير 🧩 (${stage.shortLabel.ar} · ${unit.title.ar}):\nتخيّل أنك صممت نموذجًا أوليًا في «${lesson.title.ar}»، وعندما جرّبه زميلك شعر بالحيرة ولم يعرف ماذا يضغط أولًا!\n\nلن أعطيك الحل المباشر — إليك التلميح الأول فقط:\nانظر إلى «وضوح الخطوة الأولى» و«رد الفعل الفوري» بعد التفاعل.\n\nما التعديل البسيط الذي ستقترحه لتحسين التجربة؟ (وإذا احتجت، اطلب التلميح الثاني أو اسأل معلمك!)`,
            suggestions: [
              'أضيف زر بداية واضحًا ورسالة توجيه',
              'أعطني التلميح الثاني',
              'كيف أختبر الحل مع زميلي؟',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Young Innovator Challenge 🧩 (${stage.shortLabel.en} · ${unit.title.en}):\nImagine you built a prototype for "${lesson.title.en}", and when a classmate tries it, they feel unsure what to click or test first!\n\nNo spoilers—here is Hint #1 only:\nThink about "clarity of the first action" and "instant feedback" when the user interacts.\n\nWhat small improvement would you try first? (Ask for Hint #2 anytime!)`,
            suggestions: [
              'Add a clear start button and friendly cue',
              'Give me Hint #2',
              'How should I test my fix with a classmate?',
            ],
            nextStep: step + 1,
          };
    }

    case 'ask_anything':
    default: {
      return lang === 'ar'
        ? {
            reply: `سؤال رائع! في منهج «من الفكرة إلى الابتكار» نربط كل سؤال بالتفكير العملي في ${stage.shortLabel.ar}.\n\nنحن الآن عند الدرس ${lesson.number}: «${lesson.title.ar}» (${lesson.practice.ar}).\nالمهارات التي تكتسبها هذا العام تشمل: ${stage.skills
              .slice(0, 2)
              .map((s) => s.ar)
              .join('، ')}.\n\nاكتب سؤالك بالتفصيل، أو اختر أحد المسارات أدناه لنكمل معًا خطوة بخطوة!`,
            suggestions: [
              'اشرح لي الدرس الحالي ببساطة',
              'أعطني أمثلة مشروعات لصفي',
              'كيف أحافظ على أماني الرقمي؟',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Great curiosity! In "From Idea to Innovation", we connect every question to hands-on thinking in ${stage.shortLabel.en}.\n\nYour active lesson is Lesson ${lesson.number}: "${lesson.title.en}" (${lesson.practice.en}).\nCore skills this year include: ${stage.skills
              .slice(0, 2)
              .map((s) => s.en)
              .join(', ')}.\n\nType your exact question, or choose a guided prompt below!`,
            suggestions: [
              'Explain the current lesson simply',
              'Show project examples for my grade',
              'How do I stay safe online?',
            ],
            nextStep: step + 1,
          };
    }
  }
}

function generateTeacherOfflineReply(params: {
  lang: Language;
  stage: ReturnType<typeof resolveLessonSelection>['stage'];
  unit: ReturnType<typeof resolveLessonSelection>['unit'];
  lesson: ReturnType<typeof resolveLessonSelection>['lesson'];
  branchId?: AssistantBranchId;
  step: number;
}): LocalGuidedReply {
  const { lang, stage, unit, lesson, branchId, step } = params;
  const rubricSummary = ASSESSMENT_RUBRIC.map(
    (r) => `${r.title[lang]} (${r.weight}%)`
  ).join(lang === 'ar' ? ' · ' : ' · ');

  switch (branchId) {
    case 'teacher_objectives':
      return lang === 'ar'
        ? {
            reply: `أهداف الدرس ${lesson.number} — ${stage.shortLabel.ar} (${unit.title.ar}):\n«${lesson.title.ar}»\n\n• الهدف العملي المباشر: تمكين الطالب من تطبيق «${lesson.practice.ar}».\n• الارتباط بالوحدة: يمهّد لمشروع الوحدة (${unit.unitProject.ar}).\n• مؤشرات الفهم: يشرح الطالب خطواته منطقيًا، ويجرّب تعديلًا واحدًا بنفسه، ويعرض نتيجته في دقيقة.\n• الفلسفة المعتمدة: ${TEACHING_PILLARS[0].title.ar}.`,
            suggestions: [
              'اقترح أنشطة عملية لهذا الدرس',
              'أعدّ أسئلة وتحديات متدرجة',
              'كيف أبسّط المفهوم للطلاب؟',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Lesson ${lesson.number} Objectives — ${stage.shortLabel.en} (${unit.title.en}):\n"${lesson.title.en}"\n\n• Practical Outcome: Students hands-on practice "${lesson.practice.en}".\n• Unit Alignment: Feeds directly into the unit project (${unit.unitProject.en}).\n• Mastery Signals: Student explains their flow logically, iterates once after testing, and demos in 60 seconds.\n• Teaching Pillar: ${TEACHING_PILLARS[0].title.en}.`,
            suggestions: [
              'Suggest hands-on activities for this lesson',
              'Prepare leveled questions & challenges',
              'How can I simplify this concept?',
            ],
            nextStep: step + 1,
          };

    case 'teacher_activities':
      return lang === 'ar'
        ? {
            reply: `أنشطة صفّية مقترحة للدرس ${lesson.number} («${lesson.title.ar}»):\n\n1. نشاط التخطيط الورقي (10 دقائق): يرسم كل ثنائي مخططًا مبسطًا لـ «${lesson.practice.ar}» قبل لمس الجهاز.\n2. نشاط التجربة والتبادل (15 دقيقة): ينفّذ الطالب النموذج الأولي ثم يختبره زميله ويقدم ملاحظة تحسين واحدة لطيفة.\n3. دقيقة العرض (5 دقائق): يشرح طالبان الفكرة والتحدي الذي تغلبا عليه.`,
            suggestions: [
              'أعدّ أسئلة وتحديات للحصة',
              'اقترح مشروعات مرتبطة بالوحدة',
              'وضح توزيع درجات التقييم',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Classroom Activities for Lesson ${lesson.number} ("${lesson.title.en}"):\n\n1. Paper Blueprint (10 min): Pairs sketch "${lesson.practice.en}" on paper before opening any device.\n2. Build & Peer-Swap (15 min): Students build v1, then swap with a partner for one kind usability tip.\n3. 1-Minute Showcase (5 min): Two volunteers demo their work and explain one bug they solved.`,
            suggestions: [
              'Prepare leveled questions for class',
              'Suggest unit-aligned projects',
              'Show the 100% grading rubric',
            ],
            nextStep: step + 1,
          };

    case 'teacher_questions':
      return lang === 'ar'
        ? {
            reply: `أسئلة وتحديات متدرجة للدرس ${lesson.number} («${lesson.title.ar}»):\n\n• سؤال فهم أساسي: ما الفائدة العملية من «${lesson.practice.ar}»؟\n• سؤال تفكير وحل مشكلات: ماذا سيحدث لو أخطأ المستخدم في التفاعل؟ كيف نجعل الواجهة أوضح؟\n• تحدي ابتكار: أضف تحسينًا صغيرًا من اختيارك يرفع قيمة المشروع دون تعقيد.\n\nالتقييم وفق المنهج: ${rubricSummary}.`,
            suggestions: [
              'اقترح أنشطة عملية للحصة',
              'كيف أبسّط المفهوم للطلاب؟',
              'أفكار مشروعات نهاية الوحدة',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Leveled Questions & Challenge for Lesson ${lesson.number} ("${lesson.title.en}"):\n\n• Recall & Understanding: Why does "${lesson.practice.en}" matter to a user?\n• Problem-Solving: What if a first-time user gets stuck? How can we make it clearer?\n• Innovation Challenge: Add one thoughtful improvement without overcomplicating the flow.\n\nOfficial Rubric: ${rubricSummary}.`,
            suggestions: [
              'Suggest classroom activities',
              'How to simplify this concept?',
              'Unit capstone project ideas',
            ],
            nextStep: step + 1,
          };

    case 'teacher_simplify':
      return lang === 'ar'
        ? {
            reply: `تبسيط مفاهيم الدرس ${lesson.number} لـ ${stage.shortLabel.ar}:\n\n• التشبيه المقترح: شبّه «${lesson.title.ar}» بوصفة طعام أو لعبة لوحية؛ لكل خطوة ترتيب واضح ونتيجة مرئية.\n• تجنّب المصطلحات المجردة: اربط كل مصطلح فورًا بما يراه الطفل على الشاشة أو في النموذج.\n• ملاحظة المرحلة: ${stage.approachNote.ar}`,
            suggestions: [
              'أعطني نشاطًا عمليًا يثبّت الشرح',
              'وضح أهداف الدرس ومؤشرات الفهم',
              'اقترح مشروعًا تطبيقيًا للوحدة',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Simplifying Lesson ${lesson.number} for ${stage.shortLabel.en}:\n\n• Everyday Analogy: Compare "${lesson.title.en}" to a board game or recipe—clear sequence, clear rules, visible result.\n• Concrete Over Abstract: Tie every technical term directly to what students see and test.\n• Stage Approach: ${stage.approachNote.en}`,
            suggestions: [
              'Give a hands-on activity to reinforce it',
              'Outline lesson objectives',
              'Suggest a unit-aligned project',
            ],
            nextStep: step + 1,
          };

    case 'teacher_projects':
    default:
      return lang === 'ar'
        ? {
            reply: `مشروعات مرتبطة بوحدة «${unit.title.ar}» (${stage.shortLabel.ar}):\n\n• مشروع الوحدة الرسمي: ${unit.unitProject.ar}.\n• أمثلة تطبيقية من المنهج:\n${stage.projectExamples.map((e, i) => `  ${i + 1}. ${e.ar}`).join('\n')}\n• مشروع التخرج السنوي: ${stage.graduationProject.ar}\n\nتوزيع التقييم الرسمي (100%): ${rubricSummary}.`,
            suggestions: [
              'وضح أهداف الدرس الحالي',
              'اقترح أنشطة عملية داخل الفصل',
              'أعدّ أسئلة وتحديات للتقييم',
            ],
            nextStep: step + 1,
          }
        : {
            reply: `Curriculum-Aligned Projects for "${unit.title.en}" (${stage.shortLabel.en}):\n\n• Official Unit Project: ${unit.unitProject.en}.\n• Curriculum Examples:\n${stage.projectExamples.map((e, i) => `  ${i + 1}. ${e.en}`).join('\n')}\n• Annual Graduation Capstone: ${stage.graduationProject.en}\n\nOfficial Rubric (100%): ${rubricSummary}.`,
            suggestions: [
              'Outline current lesson objectives',
              'Suggest classroom activities',
              'Prepare assessment questions',
            ],
            nextStep: step + 1,
          };
  }
}
