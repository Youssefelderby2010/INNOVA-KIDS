import { Globe } from 'lucide-react';
import { Language, UI_COPY } from '../data/curriculumData';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Footer({ lang, onToggleLang }: FooterProps) {
  const sectionLinks = [
    { href: '#journey', label: UI_COPY.nav.journey[lang] },
    { href: '#grades', label: UI_COPY.nav.grades[lang] },
    { href: '#projects', label: UI_COPY.nav.projects[lang] },
    { href: '#timeline', label: lang === 'ar' ? 'الخطة السنوية' : 'Annual Plan' },
  ];

  const guideLinks = [
    { href: '#parents', label: UI_COPY.nav.parents[lang] },
    { href: '#teachers', label: UI_COPY.nav.teachers[lang] },
    { href: '#safety', label: lang === 'ar' ? 'الأمان الرقمي' : 'Digital Safety' },
    { href: '#faq', label: lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ' },
  ];

  return (
    <footer className="bg-[#050812] pt-14 pb-24 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
          {/* Curriculum Identity — strictly no company/brand names */}
          <div className="md:col-span-6 space-y-4">
            <a
              href="#top"
              className="inline-block text-lg font-extrabold text-white hover:text-sky-300 transition-colors"
            >
              {UI_COPY.brandTitle[lang]}
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {UI_COPY.footer.mission[lang]}
            </p>
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer min-h-[40px]"
            >
              <Globe className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              <span>{UI_COPY.langToggle[lang]}</span>
            </button>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-slate-300 mb-4">
              {UI_COPY.footer.sectionsHeading[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {sectionLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-sky-300 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-slate-300 mb-4">
              {UI_COPY.footer.audienceHeading[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {guideLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-sky-300 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>{UI_COPY.footer.note[lang]}</p>
          <p className="tabular-nums">
            {lang === 'ar'
              ? 'الصف الرابع · الصف الخامس · الصف السادس الابتدائي'
              : 'Grade 4 · Grade 5 · Grade 6'}
          </p>
        </div>
      </div>
    </footer>
  );
}
