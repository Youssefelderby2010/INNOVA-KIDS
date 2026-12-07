import {
  GRADE_STAGES,
  Language,
  PARENT_OUTCOMES,
  UI_COPY,
} from '../data/curriculumData';

interface ParentsSectionProps {
  lang: Language;
}

export function ParentsSection({ lang }: ParentsSectionProps) {
  const comparisonRows: {
    key: keyof (typeof GRADE_STAGES)[number]['parentComparison'];
    label: string;
  }[] = [
    { key: 'mindset', label: UI_COPY.parentsSection.rows.mindset[lang] },
    { key: 'tools', label: UI_COPY.parentsSection.rows.tools[lang] },
    { key: 'output', label: UI_COPY.parentsSection.rows.output[lang] },
    {
      key: 'independence',
      label: UI_COPY.parentsSection.rows.independence[lang],
    },
  ];

  return (
    <section
      id="parents"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-emerald-300 mb-3">
            {UI_COPY.parentsSection.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {UI_COPY.parentsSection.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {UI_COPY.parentsSection.subtitle[lang]}
          </p>
        </div>

        {/* 7 Core Child Outcomes — clean numbered editorial layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pb-16 border-b border-white/[0.08]">
          {PARENT_OUTCOMES.map((outcome, index) => (
            <div
              key={outcome.id}
              className={`pt-5 border-t border-white/[0.1] ${
                index === 6 ? 'sm:col-span-2 lg:col-span-3 lg:max-w-2xl' : ''
              }`}
            >
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-mono text-xs font-semibold text-sky-400 tabular-nums">
                  {outcome.index}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {outcome.title[lang]}
                </h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {outcome.description[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Clear 3-Year Progression Comparison */}
        <div className="pt-14">
          <div className="max-w-2xl mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              {UI_COPY.parentsSection.comparisonTitle[lang]}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {UI_COPY.parentsSection.comparisonSubtitle[lang]}
            </p>
          </div>

          {/* Responsive Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/[0.09] bg-[#0B1226]">
            <table className="w-full min-w-[680px] text-start border-collapse">
              <thead>
                <tr className="border-b border-white/[0.09] bg-white/[0.02]">
                  <th className="p-5 text-start text-xs font-semibold text-slate-400 w-44">
                    {lang === 'ar' ? 'محور التطور' : 'Growth Dimension'}
                  </th>
                  {GRADE_STAGES.map((stage) => (
                    <th key={stage.id} className="p-5 text-start">
                      <span
                        className={`block text-xs font-semibold mb-0.5 ${stage.accentTextClass}`}
                      >
                        {stage.stageName}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-white">
                        {stage.shortLabel[lang]}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {comparisonRows.map((row) => (
                  <tr key={row.key} className="align-top">
                    <th
                      scope="row"
                      className="p-5 text-start text-xs sm:text-sm font-semibold text-slate-200"
                    >
                      {row.label}
                    </th>
                    {GRADE_STAGES.map((stage) => (
                      <td
                        key={stage.id}
                        className="p-5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                      >
                        {stage.parentComparison[row.key][lang]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
