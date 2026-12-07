import { Award } from 'lucide-react';
import {
  GRADE_STAGES,
  GradeId,
  Language,
  UI_COPY,
} from '../data/curriculumData';

interface AnnualTimelineProps {
  lang: Language;
  selectedGrade: GradeId;
  onSelectGrade: (gradeId: GradeId) => void;
}

export function AnnualTimeline({
  lang,
  selectedGrade,
  onSelectGrade,
}: AnnualTimelineProps) {
  const activeStage =
    GRADE_STAGES.find((stage) => stage.id === selectedGrade) ?? GRADE_STAGES[0];

  return (
    <section
      id="timeline"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Grade Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-sky-300 mb-3">
              {UI_COPY.timelineSection.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              {UI_COPY.timelineSection.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {UI_COPY.timelineSection.subtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'اختر الصف للخطة السنوية' : 'Select grade for annual plan'}
            className="inline-flex w-full sm:w-auto items-center gap-1 rounded-xl border border-white/[0.1] bg-[#0B1226] p-1"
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
                  className={`flex-1 sm:flex-initial rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-sky-400 text-[#050914]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {stage.shortLabel[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Structural Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {UI_COPY.timelineSection.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/[0.08] bg-[#0B1226] px-5 py-4"
            >
              <p className="font-mono text-2xl sm:text-3xl font-extrabold text-white tabular-nums mb-1">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-400">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Horizontal/Vertical 4-Stage Annual Timeline */}
        <div className="relative">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 inset-x-10 h-px bg-gradient-to-l from-sky-400/40 via-indigo-400/40 to-emerald-400/50"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {activeStage.units.map((unit) => (
              <div
                key={unit.id}
                className="relative flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B1226] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/35 bg-[#0F1B38] font-mono text-sm font-bold text-sky-300 tabular-nums">
                      {unit.order}
                    </span>
                    <span className="text-xs text-slate-400">
                      {unit.englishSubtitle}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-4">
                    {unit.title[lang]}
                  </h3>

                  {/* 3 Lessons in Unit */}
                  <ol className="space-y-3 mb-5">
                    {unit.lessons.map((lesson) => (
                      <li
                        key={lesson.number}
                        className="text-xs sm:text-sm text-slate-300 leading-relaxed"
                      >
                        <span className="font-mono text-xs font-semibold text-sky-400 me-1.5 tabular-nums">
                          {UI_COPY.timelineSection.lessonPrefix[lang]}{' '}
                          {lesson.number}:
                        </span>
                        <span>{lesson.title[lang]}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-4 border-t border-white/[0.08] text-xs text-slate-300">
                  <span className="block font-semibold text-emerald-300 mb-1">
                    {UI_COPY.journeySection.unitProjectLabel[lang]}
                  </span>
                  <span>{unit.unitProject[lang]}</span>
                </div>
              </div>
            ))}

            {/* 4th Node: End-of-Year Graduation Capstone */}
            <div className="relative flex flex-col justify-between rounded-2xl border border-emerald-400/30 bg-gradient-to-b from-[#0E1E2B] to-[#0B1226] p-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-emerald-300">
                    {UI_COPY.timelineSection.graduationStage[lang]}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-3">
                  {UI_COPY.journeySection.graduationLabel[lang]}
                </h3>

                <p className="text-sm text-slate-200 leading-relaxed mb-4">
                  {activeStage.graduationProject[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.1] text-xs text-slate-300 leading-relaxed">
                <span className="block font-semibold text-sky-300 mb-1">
                  {UI_COPY.journeySection.outcomeLabel[lang]}
                </span>
                <span>{activeStage.yearOutcome[lang]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
