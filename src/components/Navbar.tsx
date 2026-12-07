import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/curriculumData';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#journey', label: UI_COPY.nav.journey[lang] },
    { href: '#grades', label: UI_COPY.nav.grades[lang] },
    { href: '#projects', label: UI_COPY.nav.projects[lang] },
    { href: '#parents', label: UI_COPY.nav.parents[lang] },
    { href: '#teachers', label: UI_COPY.nav.teachers[lang] },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#070B18]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-base sm:text-lg font-bold tracking-tight text-white hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
        >
          {UI_COPY.brandTitle[lang]}
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:inset-x-0 after:h-px after:bg-sky-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (Language Switcher) + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'ar'
                ? 'Switch language to English'
                : 'تبديل اللغة إلى العربية'
            }
            className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/12 px-4 py-2 text-xs sm:text-sm font-semibold text-sky-200 hover:bg-sky-500/20 hover:border-sky-300/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <Globe className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.langToggle[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-200 hover:bg-white/[0.08] transition-colors min-h-[44px] min-w-[44px] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label={lang === 'ar' ? 'القائمة السريعة' : 'Mobile Navigation'}
          className="md:hidden border-t border-white/[0.08] bg-[#0B1124] px-4 py-4"
        >
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-sm font-medium text-slate-200 hover:text-sky-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
