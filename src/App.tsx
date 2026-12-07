import { useEffect, useState } from 'react';
import { AnnualTimeline } from './components/AnnualTimeline';
import { Footer } from './components/Footer';
import { GradesOverview } from './components/GradesOverview';
import { HeroSection } from './components/HeroSection';
import { InnovaAiAssistant } from './components/InnovaAiAssistant';
import { JourneyExplorer } from './components/JourneyExplorer';
import { Navbar } from './components/Navbar';
import { ParentsSection } from './components/ParentsSection';
import { ProjectsGallery } from './components/ProjectsGallery';
import { SafetyAndFaqSection } from './components/SafetyAndFaqSection';
import { TeachersSection } from './components/TeachersSection';
import { GRADE_STAGES, GradeId, Language } from './data/curriculumData';
import { AssistantBranchId, LessonContext } from './lib/innovaAiShared';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [lessonContext, setLessonContext] = useState<LessonContext>({
    gradeId: 'grade4',
    unitId: GRADE_STAGES[0].units[0].id,
    lessonNumber: 1,
  });
  const [aiOpen, setAiOpen] = useState<boolean>(false);
  const [aiPromptRequest, setAiPromptRequest] = useState<{
    nonce: number;
    branchId?: AssistantBranchId;
    text?: string;
  } | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'من الفكرة إلى الابتكار | منهج تكنولوجي إبداعي للأطفال'
        : 'From Idea to Innovation | Creative Tech Curriculum for Kids';
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleSelectGrade = (gradeId: GradeId) => {
    const stage = GRADE_STAGES.find((g) => g.id === gradeId) ?? GRADE_STAGES[0];
    setLessonContext({
      gradeId,
      unitId: stage.units[0].id,
      lessonNumber: stage.units[0].lessons[0].number,
    });
  };

  const handleSelectGradeAndScroll = (gradeId: GradeId) => {
    handleSelectGrade(gradeId);
    const journeyEl = document.getElementById('journey');
    if (journeyEl) {
      journeyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectLessonContext = (unitId: string, lessonNumber: number) => {
    setLessonContext((prev) => ({
      ...prev,
      unitId,
      lessonNumber,
    }));
  };

  const handleAskAiAboutLesson = (
    gradeId: GradeId,
    unitId: string,
    lessonNumber: number
  ) => {
    setLessonContext({ gradeId, unitId, lessonNumber });
    setAiOpen(true);
    setAiPromptRequest({
      nonce: Date.now(),
      branchId: 'explain_lesson',
    });
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen curriculum-backdrop text-slate-100"
    >
      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <HeroSection
          lang={lang}
          selectedGrade={lessonContext.gradeId}
          onSelectGradeAndScroll={handleSelectGradeAndScroll}
        />

        <JourneyExplorer
          lang={lang}
          selectedGrade={lessonContext.gradeId}
          onSelectGrade={handleSelectGrade}
          onSelectLessonContext={handleSelectLessonContext}
          onAskAiAboutLesson={handleAskAiAboutLesson}
        />

        <GradesOverview
          lang={lang}
          onSelectGradeAndScroll={handleSelectGradeAndScroll}
        />

        <ProjectsGallery lang={lang} />

        <ParentsSection lang={lang} />

        <TeachersSection lang={lang} />

        <AnnualTimeline
          lang={lang}
          selectedGrade={lessonContext.gradeId}
          onSelectGrade={handleSelectGrade}
        />

        <SafetyAndFaqSection lang={lang} />
      </main>

      <Footer lang={lang} onToggleLang={handleToggleLang} />

      <InnovaAiAssistant
        lang={lang}
        context={lessonContext}
        onChangeContext={setLessonContext}
        isOpen={aiOpen}
        onOpenChange={setAiOpen}
        initialPromptRequest={aiPromptRequest}
      />
    </div>
  );
}
