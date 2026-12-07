import { useEffect, useState } from 'react';
import { Award, CheckCircle2, ChevronDown, Sparkles, Target } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GRADE_STAGES,
  GradeId,
  Language,
  UI_COPY,
} from '../data/curriculumData';

interface JourneyExplorerProps {
  lang: Language;
  selectedGrade: GradeId;
  onSelectGrade: (gradeId: GradeId) => void;
  onSelectLessonContext?: (unitId: string, lessonNumber: number) => void;
  onAskAiAboutLesson?: (
    gradeId: GradeId,
    unitId: string,
    lessonNumber: number
  ) => void;
}

export function JourneyExplorer({
  lang,
  selectedGrade,
  onSelectGrade,
  onSelectLessonContext,
  onAskAiAboutLesson,
}: JourneyExplorerProps) {
  const activeStage =
    GRADE_STAGES.find((stage) => stage.id === selectedGrade) ?? GRADE_STAGES[0];
  const [expandedUnitId, setExpandedUnitId] = useState<string>(
    activeStage.units[0].id
  );

  useEffect(() => {
    setExpandedUnitId(activeStage.units[0].id);
  }, [activeStage.id]);

  return (
    <section
      id="journey"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Grade Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-sky-300 mb-3">
              {UI_COPY.journeySection.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              {UI_COPY.journeySection.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {UI_COPY.journeySection.subtitle[lang]}
            </p>
          </div>

          {/* Interactive Grade Tabs */}
          <div
            role="tablist"
            aria-label={UI_COPY.journeySection.title[lang]}
            className="inline-flex w-full sm:w-auto items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0B1226] p-1.5"
          >
            {GRADE_STAGES.map((stage) => {
              const active = stage.id === selectedGrade;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectGrade(stage.id)}
                  className={`flex-1 sm:flex-initial rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] ${
                    active
                      ? 'bg-sky-400 text-[#050914] shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {stage.shortLabel[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Grade Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/[0.09] bg-[#0B1226] p-6 sm:p-8 lg:p-10"
          >
            {/* Stage Banner Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 border-b border-white/[0.08]">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400 mb-2">
                  <span className={`font-semibold ${activeStage.accentTextClass}`}>
                    {activeStage.stageName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStage.heroAction[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {lang === 'ar' ? '3 وحدات · 9 دروس' : '3 Units · 9 Lessons'}
                  </span>
                </div>
                <h3 className="text-xl sm:text-3xl font-bold text-white">
                  {activeStage.title[lang]} — «{activeStage.motto[lang]}»
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
                {activeStage.approachNote[lang]}
              </p>
            </div>

            {/* Two-Zone Layout: Units Accordion (Left/Start 7 cols) + Outcomes & Skills (Right/End 5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8">
              {/* Interactive Units & Lessons Explorer */}
              <div className="lg:col-span-7">
                <h4 className="text-sm font-semibold text-slate-200 mb-4">
                  {UI_COPY.journeySection.unitsLabel[lang]}
                </h4>

                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {activeStage.units.map((unit) => {
                    const isOpen = expandedUnitId === unit.id;
                    return (
                      <div key={unit.id} className="py-4">
                        <button
                          type="button"
                          onClick={() => {
                            const nextId = isOpen ? '' : unit.id;
                            setExpandedUnitId(nextId);
                            if (nextId && onSelectLessonContext) {
                              onSelectLessonContext(
                                unit.id,
                                unit.lessons[0].number
                              );
                            }
                          }}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 text-start cursor-pointer py-1 group"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1">
                              <span className={`font-mono font-semibold ${activeStage.accentTextClass}`}>
                                {lang === 'ar'
                                  ? `الوحدة ${unit.order}`
                                  : `Unit ${unit.order}`}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{unit.englishSubtitle}</span>
                              <span aria-hidden="true">·</span>
                              <span>{UI_COPY.journeySection.lessonsCountLabel[lang]}</span>
                            </div>
                            <span className="text-base sm:text-lg font-bold text-white group-hover:text-sky-200 transition-colors">
                              {unit.title[lang]}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                              isOpen ? 'rotate-180 text-sky-300' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <div className="pt-4 pb-2 space-y-5">
                            <p className="text-sm text-slate-300 leading-relaxed">
                              {unit.summary[lang]}
                            </p>

                            {/* 3 Lessons inside the unit */}
                            <div className="space-y-3 ps-3 sm:ps-4 border-s border-white/[0.1]">
                              {unit.lessons.map((lesson) => (
                                <div
                                  key={lesson.number}
                                  className="flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                                >
                                  <div className="space-y-0.5">
                                    <p className="text-sm font-semibold text-slate-100">
                                      <span className="font-mono text-xs text-sky-300 me-2 tabular-nums">
                                        {lang === 'ar'
                                          ? `الدرس ${lesson.number}`
                                          : `Lesson ${lesson.number}`}
                                      </span>
                                      {lesson.title[lang]}
                                    </p>
                                    <p className="text-xs sm:text-sm text-slate-400">
                                      {lesson.practice[lang]}
                                    </p>
                                  </div>
                                  {onAskAiAboutLesson && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onAskAiAboutLesson(
                                          activeStage.id,
                                          unit.id,
                                          lesson.number
                                        )
                                      }
                                      className="inline-flex items-center gap-1.5 self-start rounded-lg border border-violet-400/25 bg-violet-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-violet-200 hover:bg-violet-500/20 hover:border-violet-300/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                      <Sparkles className="w-3 h-3 text-sky-300" aria-hidden="true" />
                                      <span>
                                        {lang === 'ar'
                                          ? 'اسأل INNOVA AI'
                                          : 'Ask INNOVA AI'}
                                      </span>
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>

                            {/* Unit Capstone */}
                            <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                              <span className="font-semibold text-emerald-300">
                                {UI_COPY.journeySection.unitProjectLabel[lang]}:
                              </span>
                              <span className="text-slate-200">
                                {unit.unitProject[lang]}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Skills, Examples, Graduation & Year Outcome */}
              <div className="lg:col-span-5 flex flex-col gap-7">
                {/* Skills */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-200 mb-3.5">
                    {UI_COPY.journeySection.skillsLabel[lang]}
                  </h4>
                  <ul className="space-y-2.5">
                    {activeStage.skills.map((skill, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-400 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{skill[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Examples */}
                <div className="pt-6 border-t border-white/[0.08]">
                  <h4 className="text-sm font-semibold text-slate-200 mb-3">
                    {UI_COPY.journeySection.examplesLabel[lang]}
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {activeStage.projectExamples.map((example, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-sky-400 mt-1 tabular-nums">
                          0{index + 1}.
                        </span>
                        <span className="leading-relaxed">{example[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Graduation Project & End-of-Year Outcome */}
                <div className="pt-6 border-t border-white/[0.08] space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-sky-300 mb-1.5">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_COPY.journeySection.graduationLabel[lang]}</span>
                    </div>
                    <p className="text-sm sm:text-[15px] font-semibold text-white leading-relaxed">
                      {activeStage.graduationProject[lang]}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 mb-1.5">
                      <Target className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_COPY.journeySection.outcomeLabel[lang]}</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeStage.yearOutcome[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
