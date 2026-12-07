import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  GRADE_STAGES,
  GradeId,
  HERO_IMAGE,
  Language,
  UI_COPY,
} from '../data/curriculumData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  selectedGrade: GradeId;
  onSelectGradeAndScroll: (gradeId: GradeId) => void;
}

export function HeroSection({
  lang,
  selectedGrade,
  onSelectGradeAndScroll,
}: HeroSectionProps) {
  const DirectionArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium text-sky-300/95 tracking-wide mb-4">
              {UI_COPY.hero.eyebrow[lang]}
            </p>

            <h1 className="text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.2] tracking-tight text-white mb-6">
              {UI_COPY.hero.headline[lang]}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl mb-6">
              {UI_COPY.hero.description[lang]}
            </p>

            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400 max-w-xl mb-9 pt-4 border-t border-white/[0.08]">
              {UI_COPY.hero.philosophyQuote[lang]}
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#journey"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-l from-sky-400 via-sky-500 to-indigo-500 px-6 py-3.5 text-sm sm:text-base font-bold text-[#050914] shadow-lg shadow-sky-500/20 hover:brightness-110 transition-all whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <DirectionArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#grades"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-100 hover:bg-white/[0.08] hover:border-white/25 transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </a>
            </div>
          </motion.div>

          {/* Dominant Hero Visual Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1429] min-h-[280px] sm:min-h-[360px] lg:min-h-[430px]">
              <ResilientImage
                src={HERO_IMAGE}
                alt={UI_COPY.hero.imageAlt[lang]}
                fallbackLabel={UI_COPY.brandTitle[lang]}
                className="h-full w-full object-cover"
              />
              {/* Measured contrast scrim at bottom */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B18]/85 via-[#070B18]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-emerald-300 mb-1">
                    {lang === 'ar'
                      ? 'تعلّم عملي بالمشروعات · بدون أكواد معقدة'
                      : 'Hands-On Project Learning · Age-Appropriate Tools'}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {lang === 'ar'
                      ? '9 دروس تطبيقية + 3 مشروعات وحدات + مشروع تخرج لكل صف'
                      : '9 Practical Lessons + 3 Unit Projects + 1 Graduation Capstone per Grade'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 3-Stage Visual Journey Strip */}
        <div className="mt-12 sm:mt-16 pt-10 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <p className="text-sm font-medium text-slate-300">
              {UI_COPY.hero.journeyLabel[lang]}
            </p>
            <p className="text-xs text-slate-400 tabular-nums">
              {lang === 'ar'
                ? 'الصف 4 ← الصف 5 ← الصف 6'
                : 'Grade 4 → Grade 5 → Grade 6'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {GRADE_STAGES.map((stage, idx) => {
              const isSelected = selectedGrade === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onSelectGradeAndScroll(stage.id)}
                  className={`group text-start rounded-2xl border p-5 sm:p-6 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-sky-400/45 bg-[#101A36]'
                      : 'border-white/[0.08] bg-[#0B1226]/90 hover:border-white/20 hover:bg-[#0F1831]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className={`text-xs font-semibold ${stage.accentTextClass}`}
                    >
                      {stage.heroStepLabel[lang]}
                    </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      0{idx + 1} / 03
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-200 transition-colors">
                      {stage.heroAction[lang]}
                    </h2>
                    <DirectionArrow
                      className="w-4 h-4 text-slate-400 group-hover:text-sky-300 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {stage.motto[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
