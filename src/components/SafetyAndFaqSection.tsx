import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import {
  FAQ_ITEMS,
  Language,
  SAFETY_PILLARS,
  UI_COPY,
} from '../data/curriculumData';

interface SafetyAndFaqSectionProps {
  lang: Language;
}

export function SafetyAndFaqSection({ lang }: SafetyAndFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* Digital Safety Section */}
      <section
        id="safety"
        className="py-20 sm:py-24 border-b border-white/[0.06]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-300 mb-3">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.safetySection.kicker[lang]}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                {UI_COPY.safetySection.title[lang]}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {UI_COPY.safetySection.subtitle[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SAFETY_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#0B1226] p-6"
                >
                  <span className="font-mono text-xs font-semibold text-emerald-300 tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-white mb-2">
                    {pillar.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section id="faq" className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs sm:text-sm font-medium text-sky-300 mb-3">
              {UI_COPY.faqSection.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              {UI_COPY.faqSection.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {UI_COPY.faqSection.subtitle[lang]}
            </p>
          </div>

          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-start cursor-pointer py-1 group min-h-[44px]"
                  >
                    <span className="text-base sm:text-lg font-bold text-white group-hover:text-sky-200 transition-colors">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-sky-300' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="pt-3 pb-1 pe-8">
                      <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                        {item.answer[lang]}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
