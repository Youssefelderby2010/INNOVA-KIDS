import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ASSESSMENT_RUBRIC,
  Language,
  TEACHING_PILLARS,
  UI_COPY,
} from '../data/curriculumData';

interface TeachersSectionProps {
  lang: Language;
}

const DEFAULT_LEVELS: Record<string, number> = {
  execution: 90,
  'problem-solving': 85,
  design: 85,
  creativity: 90,
  presentation: 85,
};

export function TeachersSection({ lang }: TeachersSectionProps) {
  const [levels, setLevels] = useState<Record<string, number>>(DEFAULT_LEVELS);

  const weightedScore = Math.round(
    ASSESSMENT_RUBRIC.reduce((sum, criterion) => {
      const pct = levels[criterion.id] ?? 85;
      return sum + (pct / 100) * criterion.weight;
    }, 0)
  );

  const getPerformanceLabel = (score: number) => {
    if (score >= 90) return UI_COPY.teachersSection.levelLabels.exemplary[lang];
    if (score >= 75) return UI_COPY.teachersSection.levelLabels.proficient[lang];
    if (score >= 60) return UI_COPY.teachersSection.levelLabels.developing[lang];
    return UI_COPY.teachersSection.levelLabels.emerging[lang];
  };

  const handleSliderChange = (id: string, value: number) => {
    setLevels((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section
      id="teachers"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs sm:text-sm font-medium text-violet-300 mb-3">
            {UI_COPY.teachersSection.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {UI_COPY.teachersSection.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {UI_COPY.teachersSection.subtitle[lang]}
          </p>
        </div>

        {/* Teaching Philosophy 4 Pillars */}
        <div className="mb-16">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-6">
            {UI_COPY.teachersSection.pillarsTitle[lang]}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEACHING_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-2xl border border-white/[0.08] bg-[#0B1226] p-6"
              >
                <span className="font-mono text-xs font-semibold text-violet-300 tabular-nums">
                  {pillar.index}
                </span>
                <h4 className="mt-2.5 text-base font-bold text-white leading-snug mb-2">
                  {pillar.title[lang]}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {pillar.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment Rubric + Live Interactive Educator Rubric Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Weight Distribution Overview */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {UI_COPY.teachersSection.rubricTitle[lang]}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {UI_COPY.teachersSection.rubricSubtitle[lang]}
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ASSESSMENT_RUBRIC.map((item) => (
                <div key={item.id} className="py-4">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      {item.title[lang]}
                    </h4>
                    <span className="font-mono text-sm font-bold text-sky-300 tabular-nums shrink-0">
                      {item.weight}%
                    </span>
                  </div>

                  {/* Proportional Visual Bar */}
                  <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden mb-2.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-sky-400 to-indigo-400"
                      style={{ width: `${item.weight}%` }}
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Teacher Rubric Simulator */}
          <div className="lg:col-span-6 rounded-2xl border border-white/[0.09] bg-[#0B1226] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  {UI_COPY.teachersSection.simulatorTitle[lang]}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {lang === 'ar'
                    ? 'حرّك المؤشرات لمحاكاة تقييم مشروع طالب وفق أوزان المنهج'
                    : 'Adjust criteria sliders to preview weighted project grading'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLevels(DEFAULT_LEVELS)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.08] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{UI_COPY.teachersSection.simulatorReset[lang]}</span>
              </button>
            </div>

            {/* Sliders with clear labels & numeric values */}
            <div className="space-y-5 py-6">
              {ASSESSMENT_RUBRIC.map((criterion) => {
                const currentPct = levels[criterion.id] ?? 85;
                const earnedPoints = (
                  (currentPct / 100) *
                  criterion.weight
                ).toFixed(1);
                return (
                  <div key={criterion.id}>
                    <div className="flex items-center justify-between gap-3 text-xs sm:text-sm mb-2">
                      <label
                        htmlFor={`rubric-${criterion.id}`}
                        className="font-semibold text-slate-200"
                      >
                        {criterion.title[lang]} ({criterion.weight}%)
                      </label>
                      <span className="font-mono text-xs text-sky-300 tabular-nums shrink-0">
                        {earnedPoints} / {criterion.weight}
                      </span>
                    </div>
                    <input
                      id={`rubric-${criterion.id}`}
                      type="range"
                      min={40}
                      max={100}
                      step={5}
                      value={currentPct}
                      onChange={(e) =>
                        handleSliderChange(criterion.id, Number(e.target.value))
                      }
                      className="w-full accent-sky-400 cursor-pointer h-2 rounded-lg bg-white/10"
                    />
                  </div>
                );
              })}
            </div>

            {/* Weighted Total Output */}
            <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400 mb-1">
                  {UI_COPY.teachersSection.simulatorTotal[lang]}
                </p>
                <p className="text-sm font-semibold text-emerald-300">
                  {getPerformanceLabel(weightedScore)}
                </p>
              </div>
              <div className="flex items-baseline gap-1 font-mono tabular-nums">
                <span className="text-3xl sm:text-4xl font-extrabold text-white">
                  {weightedScore}
                </span>
                <span className="text-sm text-slate-400">/ 100</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
