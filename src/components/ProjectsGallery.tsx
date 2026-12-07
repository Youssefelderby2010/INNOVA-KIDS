import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Info, X } from 'lucide-react';
import {
  GRADE_STAGES,
  GradeId,
  Language,
  SHOWCASE_PROJECTS,
  ShowcaseProject,
  UI_COPY,
} from '../data/curriculumData';
import { ResilientImage } from './ResilientImage';

interface ProjectsGalleryProps {
  lang: Language;
}

type FilterOption = 'all' | GradeId;

export function ProjectsGallery({ lang }: ProjectsGalleryProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(
    null
  );

  const visibleProjects =
    filter === 'all'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.gradeId === filter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-sky-300 mb-3">
              {UI_COPY.projectsSection.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              {UI_COPY.projectsSection.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {UI_COPY.projectsSection.subtitle[lang]}
            </p>
          </div>

          {/* Interactive Grade Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصفية النماذج حسب الصف' : 'Filter models by grade'}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.1] bg-[#0B1226] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                filter === 'all'
                  ? 'bg-sky-400 text-[#050914]'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {UI_COPY.projectsSection.filterAll[lang]}
            </button>
            {GRADE_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={filter === stage.id}
                onClick={() => setFilter(stage.id)}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  filter === stage.id
                    ? 'bg-sky-400 text-[#050914]'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {stage.shortLabel[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Clear Conceptual Examples Disclaimer */}
        <div className="mb-10 flex items-start gap-3 rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <Info
            className="w-4 h-4 text-sky-300 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p>{UI_COPY.projectsSection.disclaimer[lang]}</p>
        </div>

        {/* Asymmetric Bento / Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {visibleProjects.map((project, idx) => {
            const spanClass =
              filter === 'all' && idx < 2
                ? 'lg:col-span-3'
                : 'lg:col-span-2';
            return (
              <article
                key={project.id}
                className={`${spanClass} group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1226] hover:border-sky-400/35 transition-colors`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F172A]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt[lang]}
                    fallbackLabel={project.title[lang]}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Clean Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                      <span className="font-semibold text-sky-300">
                        {project.category[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.gradeLabel[lang]}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                      {project.title[lang]}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center justify-between gap-2 pt-4 border-t border-white/[0.08] text-xs sm:text-sm font-semibold text-sky-300 hover:text-sky-200 transition-colors cursor-pointer min-h-[40px]"
                  >
                    <span>{UI_COPY.projectsSection.viewDetails[lang]}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Model Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#040712]/80 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0B1226] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F172A]">
              <ResilientImage
                src={activeProject.image}
                alt={activeProject.imageAlt[lang]}
                fallbackLabel={activeProject.title[lang]}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1226] via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={UI_COPY.projectsSection.close[lang]}
                className="absolute top-4 end-4 inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#070B18]/80 p-2 text-white hover:bg-[#070B18] transition-colors cursor-pointer min-h-[44px] min-w-[44px]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                  <span className="font-semibold text-sky-300">
                    {activeProject.category[lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.gradeLabel[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-400">
                    {lang === 'ar' ? 'نموذج تصوري توضيحي' : 'Conceptual Example'}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-extrabold text-white mb-2"
                >
                  {activeProject.title[lang]}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeProject.summary[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-white/[0.08]">
                <div>
                  <h4 className="text-xs font-semibold text-sky-300 mb-1.5">
                    {UI_COPY.projectsSection.modalTools[lang]}
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {activeProject.tools[lang]}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-emerald-300 mb-1.5">
                    {UI_COPY.projectsSection.modalRole[lang]}
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {activeProject.studentRole[lang]}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08]">
                <h4 className="text-xs font-semibold text-slate-200 mb-3">
                  {UI_COPY.projectsSection.modalGoals[lang]}
                </h4>
                <ul className="space-y-2.5">
                  {activeProject.learningGoals.map((goal, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{goal[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/[0.1] transition-colors cursor-pointer min-h-[42px]"
                >
                  {UI_COPY.projectsSection.close[lang]}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
