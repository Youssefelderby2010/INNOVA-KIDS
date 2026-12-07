import { ArrowLeft, ArrowRight, Award } from 'lucide-react';
import {
  GRADE_STAGES,
  GradeId,
  Language,
  UI_COPY,
} from '../data/curriculumData';

interface GradesOverviewProps {
  lang: Language;
  onSelectGradeAndScroll: (gradeId: GradeId) => void;
}

export function GradesOverview({
  lang,
  onSelectGradeAndScroll,
}: GradesOverviewProps) {
  const DirectionArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="grades"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-sky-300 mb-3">
            {UI_COPY.gradesSection.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {UI_COPY.gradesSection.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {UI_COPY.gradesSection.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {GRADE_STAGES.map((stage) => (
            <article
              key={stage.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B1226] p-6 sm:p-7"
            >
              <div>
                {/* Stage Header */}
                <div className="pb-5 border-b border-white/[0.08]">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-2">
                    <span className={`font-semibold ${stage.accentTextClass}`}>
                      {stage.stageName}
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {lang === 'ar'
                        ? `الصف ${stage.numeric}`
                        : `Grade ${stage.numeric}`}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                    {stage.title[lang]}
                  </h3>
                  <p className={`text-sm font-semibold ${stage.accentTextClass}`}>
                    «{stage.motto[lang]}»
                  </p>
                </div>

                {/* Approach Clarification (especially important for Grade 5 No-Code) */}
                <p className="py-4 text-xs sm:text-sm text-slate-400 leading-relaxed border-b border-white/[0.06]">
                  {stage.approachNote[lang]}
                </p>

                {/* 3 Units Breakdown */}
                <div className="divide-y divide-white/[0.06] py-2">
                  {stage.units.map((unit) => (
                    <div key={unit.id} className="py-4">
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h4 className="text-sm sm:text-[15px] font-bold text-white">
                          <span className="font-mono text-xs text-slate-400 me-2 tabular-nums">
                            {unit.order}.
                          </span>
                          {unit.title[lang]}
                        </h4>
                        <span className="text-[11px] text-slate-500 whitespace-nowrap shrink-0">
                          {unit.englishSubtitle}
                        </span>
                      </div>
                      <ul className="space-y-1.5 mt-2">
                        {unit.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-[13px] text-slate-300 leading-relaxed ps-3 relative before:content-[''] before:absolute before:start-0 before:top-2 before:w-1 before:h-1 before:rounded-full before:bg-slate-500"
                          >
                            {item[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Graduation Project & Interactive Jump Action */}
              <div className="pt-5 mt-2 border-t border-white/[0.08] space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 mb-1">
                    <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.gradesSection.graduationPrefix[lang]}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {stage.graduationProject[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectGradeAndScroll(stage.id)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-100 hover:bg-white/[0.08] hover:border-sky-400/35 hover:text-sky-200 transition-colors cursor-pointer min-h-[42px]"
                >
                  <span>{UI_COPY.gradesSection.exploreStageCta[lang]}</span>
                  <DirectionArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
