import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Bot,
  GraduationCap,
  Layers,
  Loader2,
  Minus,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import { GRADE_STAGES, GradeId, Language } from '../data/curriculumData';
import { generateLocalGuidedReply } from '../lib/innovaAiOffline';
import {
  AssistantBranchId,
  AssistantMode,
  ChatApiErrorCode,
  ChatApiResponse,
  LessonContext,
  MAX_MESSAGE_LENGTH,
  resolveLessonSelection,
  STUDENT_BRANCHES,
  STUDENT_WELCOME,
  TEACHER_BRANCHES,
  TEACHER_WELCOME,
} from '../lib/innovaAiShared';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'welcome' | 'gemini' | 'local_guide' | 'safety_guard';
  suggestions?: string[];
  branchId?: AssistantBranchId;
}

interface PendingRetry {
  text: string;
  branchId?: AssistantBranchId;
}

interface InnovaAiAssistantProps {
  lang: Language;
  context: LessonContext;
  onChangeContext: (next: LessonContext) => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  initialPromptRequest?: {
    nonce: number;
    branchId?: AssistantBranchId;
    text?: string;
  } | null;
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function InnovaAiAssistant({
  lang,
  context,
  onChangeContext,
  isOpen,
  onOpenChange,
  initialPromptRequest,
}: InnovaAiAssistantProps) {
  const [mode, setMode] = useState<AssistantMode>('student');
  const [activeBranch, setActiveBranch] = useState<AssistantBranchId | undefined>(
    undefined
  );
  const [showBranches, setShowBranches] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [localSteps, setLocalSteps] = useState<Record<string, number>>({});
  const [apiNotice, setApiNotice] = useState<{
    code: ChatApiErrorCode | 'NETWORK_ERROR';
    message: string;
  } | null>(null);
  const [lastFailed, setLastFailed] = useState<PendingRetry | null>(null);

  const [studentMessages, setStudentMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-student',
      role: 'assistant',
      text: STUDENT_WELCOME[lang],
      source: 'welcome',
    },
  ]);

  const [teacherMessages, setTeacherMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-teacher',
      role: 'assistant',
      text: TEACHER_WELCOME[lang],
      source: 'welcome',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const lastHandledNonceRef = useRef<number>(0);

  const messages = mode === 'student' ? studentMessages : teacherMessages;
  const branches = mode === 'student' ? STUDENT_BRANCHES : TEACHER_BRANCHES;

  const { stage, unit, lesson } = useMemo(
    () => resolveLessonSelection(context),
    [context]
  );

  const allStageLessons = useMemo(
    () =>
      stage.units.flatMap((u) =>
        u.lessons.map((l) => ({
          unitId: u.id,
          unitOrder: u.order,
          unitTitle: u.title,
          lesson: l,
        }))
      ),
    [stage]
  );

  // Sync welcome messages automatically when site language toggles
  useEffect(() => {
    setStudentMessages((prev) =>
      prev.map((m) =>
        m.id === 'welcome-student' ? { ...m, text: STUDENT_WELCOME[lang] } : m
      )
    );
    setTeacherMessages((prev) =>
      prev.map((m) =>
        m.id === 'welcome-teacher' ? { ...m, text: TEACHER_WELCOME[lang] } : m
      )
    );
  }, [lang]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Keyboard Escape closes/minimizes panel cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onOpenChange]);

  const appendLocalGuidedReply = (
    userText: string,
    branchId: AssistantBranchId | undefined,
    targetMode: AssistantMode
  ) => {
    const stepKey = `${targetMode}:${context.gradeId}:${lesson.number}:${branchId ?? 'general'}`;
    const currentStep = localSteps[stepKey] ?? 0;

    const guided = generateLocalGuidedReply({
      message: userText,
      lang,
      mode: targetMode,
      context: {
        gradeId: stage.id,
        unitId: unit.id,
        lessonNumber: lesson.number,
      },
      branchId,
      step: currentStep,
    });

    setLocalSteps((prev) => ({ ...prev, [stepKey]: guided.nextStep }));

    const targetSetter =
      targetMode === 'student' ? setStudentMessages : setTeacherMessages;

    targetSetter((prev) => [
      ...prev,
      {
        id: makeId(),
        role: 'assistant',
        text: guided.reply,
        source: 'local_guide',
        suggestions: guided.suggestions,
        branchId,
      },
    ]);
  };

  const sendMessage = async (
    rawText: string,
    branchOverride?: AssistantBranchId,
    options?: { skipUserAppend?: boolean; forceLocal?: boolean; targetMode?: AssistantMode }
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const effectiveMode = options?.targetMode ?? mode;
    const effectiveBranch = branchOverride ?? activeBranch;
    const targetSetter =
      effectiveMode === 'student' ? setStudentMessages : setTeacherMessages;
    const currentHistory =
      effectiveMode === 'student' ? studentMessages : teacherMessages;

    if (effectiveBranch) {
      setActiveBranch(effectiveBranch);
    }
    setShowBranches(false);
    setInputValue('');
    setLastFailed(null);

    if (!options?.skipUserAppend) {
      targetSetter((prev) => [
        ...prev,
        {
          id: makeId(),
          role: 'user',
          text: trimmed,
          branchId: effectiveBranch,
        },
      ]);
    }

    if (options?.forceLocal) {
      appendLocalGuidedReply(trimmed, effectiveBranch, effectiveMode);
      return;
    }

    setIsLoading(true);

    try {
      const historyPayload = currentHistory
        .filter((m) => m.source !== 'welcome')
        .slice(-10)
        .map((m) => ({ role: m.role, text: m.text }));

      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          mode: effectiveMode,
          context: {
            gradeId: stage.id,
            unitId: unit.id,
            lessonNumber: lesson.number,
          },
          branchId: effectiveBranch,
          history: historyPayload,
        }),
      });

      let data: ChatApiResponse | null = null;
      try {
        data = (await response.json()) as ChatApiResponse;
      } catch {
        data = null;
      }

      if (response.ok && data?.ok && data.reply) {
        setApiNotice(null);
        setLastFailed(null);
        targetSetter((prev) => [
          ...prev,
          {
            id: makeId(),
            role: 'assistant',
            text: data.reply!,
            source: data.source === 'safety_guard' ? 'safety_guard' : 'gemini',
            suggestions: data.suggestions,
            branchId: effectiveBranch,
          },
        ]);
        return;
      }

      const errorCode = data?.errorCode ?? 'PROVIDER_ERROR';
      const fallbackMessage =
        data?.errorMessage ??
        (lang === 'ar'
          ? 'تعذّر الاتصال بخدمة الذكاء الاصطناعي حاليًا. تم تفعيل الوضع الإرشادي المحلي لتواصل التعلم دون توقف.'
          : 'Live AI service is currently unavailable. Local Guided Mode is active so learning continues uninterrupted.');

      setApiNotice({ code: errorCode, message: fallbackMessage });
      setLastFailed({ text: trimmed, branchId: effectiveBranch });

      // Provide immediate curriculum-grounded local guided response so child/teacher is never stuck
      appendLocalGuidedReply(trimmed, effectiveBranch, effectiveMode);
    } catch {
      const offlineMsg =
        lang === 'ar'
          ? 'لا يوجد اتصال بخدمة الذكاء الاصطناعي حاليًا. تم تفعيل الوضع الإرشادي المحلي المرتبط بالمنهج.'
          : 'No live connection to the AI service right now. Curriculum Local Guided Mode is active.';

      setApiNotice({ code: 'NETWORK_ERROR', message: offlineMsg });
      setLastFailed({ text: trimmed, branchId: effectiveBranch });
      appendLocalGuidedReply(trimmed, effectiveBranch, effectiveMode);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle deep-link requests from lesson cards on the page
  useEffect(() => {
    if (
      initialPromptRequest &&
      initialPromptRequest.nonce !== lastHandledNonceRef.current
    ) {
      lastHandledNonceRef.current = initialPromptRequest.nonce;
      const promptText =
        initialPromptRequest.text ??
        (lang === 'ar'
          ? `اشرح لي الدرس ${lesson.number}: «${lesson.title.ar}» بطريقة ممتعة وخطوات بسيطة`
          : `Explain Lesson ${lesson.number}: "${lesson.title.en}" in a fun step-by-step way`);
      void sendMessage(promptText, initialPromptRequest.branchId ?? 'explain_lesson');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPromptRequest]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(inputValue);
    }
  };

  const handleResetChat = () => {
    setApiNotice(null);
    setLastFailed(null);
    setActiveBranch(undefined);
    setShowBranches(true);
    setInputValue('');
    if (mode === 'student') {
      setStudentMessages([
        {
          id: 'welcome-student',
          role: 'assistant',
          text: STUDENT_WELCOME[lang],
          source: 'welcome',
        },
      ]);
    } else {
      setTeacherMessages([
        {
          id: 'welcome-teacher',
          role: 'assistant',
          text: TEACHER_WELCOME[lang],
          source: 'welcome',
        },
      ]);
    }
  };

  const handleRetryLive = () => {
    if (!lastFailed || isLoading) return;
    void sendMessage(lastFailed.text, lastFailed.branchId, {
      skipUserAppend: true,
    });
  };

  const handleSwitchMode = (nextMode: AssistantMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setActiveBranch(undefined);
    setShowBranches(true);
    setLastFailed(null);
  };

  const handleGradeSelect = (gradeId: GradeId) => {
    const nextStage = GRADE_STAGES.find((g) => g.id === gradeId) ?? GRADE_STAGES[0];
    onChangeContext({
      gradeId,
      unitId: nextStage.units[0].id,
      lessonNumber: nextStage.units[0].lessons[0].number,
    });
  };

  const handleLessonSelect = (lessonNum: number) => {
    const found = allStageLessons.find((item) => item.lesson.number === lessonNum);
    if (!found) return;
    onChangeContext({
      gradeId: stage.id,
      unitId: found.unitId,
      lessonNumber: found.lesson.number,
    });
  };

  const sourceLabel = (source?: ChatMessage['source']) => {
    if (source === 'gemini') {
      return lang === 'ar' ? 'INNOVA AI · اتصال مباشر' : 'INNOVA AI · Live';
    }
    if (source === 'local_guide') {
      return lang === 'ar'
        ? 'INNOVA AI · الوضع الإرشادي المحلي'
        : 'INNOVA AI · Local Guide';
    }
    if (source === 'safety_guard') {
      return lang === 'ar'
        ? 'INNOVA AI · حارس الأمان الرقمي'
        : 'INNOVA AI · Safety Guard';
    }
    return 'INNOVA AI';
  };

  return (
    <>
      {/* Persistent Floating Launcher Button — respects Safe Areas & never covers main content */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-expanded={false}
          aria-controls="innova-ai-dialog"
          aria-label={
            lang === 'ar'
              ? 'افتح المساعد الذكي INNOVA AI'
              : 'Open INNOVA AI Assistant'
          }
          className="fixed z-40 end-4 sm:end-6 bottom-[max(1rem,env(safe-area-inset-bottom))] inline-flex items-center gap-2.5 rounded-2xl border border-violet-300/35 bg-gradient-to-l from-indigo-600 via-violet-600 to-sky-600 px-4 sm:px-5 py-3 text-sm font-bold text-white shadow-xl shadow-indigo-950/60 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer min-h-[48px]"
        >
          <Sparkles className="w-4 h-4 text-sky-200 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">INNOVA AI</span>
        </button>
      )}

      {/* Responsive Chat Panel */}
      {isOpen && (
        <aside
          id="innova-ai-dialog"
          role="dialog"
          aria-modal="false"
          aria-label={
            lang === 'ar' ? 'المساعد التعليمي INNOVA AI' : 'INNOVA AI Educational Assistant'
          }
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          className="fixed z-50 inset-x-2 sm:inset-x-auto sm:end-6 bottom-[max(0.5rem,env(safe-area-inset-bottom))] sm:bottom-6 w-auto sm:w-[430px] md:w-[460px] h-[min(86dvh,680px)] flex flex-col overflow-hidden rounded-2xl border border-violet-400/25 bg-[#090F22] shadow-2xl shadow-black/70"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-gradient-to-l from-[#141A3A] via-[#111735] to-[#0D1530] px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/20 text-violet-200 shrink-0">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-extrabold text-white truncate">
                  INNOVA AI
                </h2>
                <p className="text-[11px] text-slate-300 truncate">
                  {mode === 'student'
                    ? lang === 'ar'
                      ? 'وضع الطالب · مساعدك الإبداعي'
                      : 'Student Mode · Creative Mentor'
                    : lang === 'ar'
                      ? 'وضع المعلم · تحضير الأنشطة والدروس'
                      : 'Teacher Mode · Classroom Prep'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                title={lang === 'ar' ? 'محادثة جديدة' : 'New conversation'}
                aria-label={lang === 'ar' ? 'بدء محادثة جديدة' : 'Start new conversation'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                title={lang === 'ar' ? 'تصغير' : 'Minimize'}
                aria-label={lang === 'ar' ? 'تصغير المساعد' : 'Minimize assistant'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                title={lang === 'ar' ? 'إغلاق' : 'Close'}
                aria-label={lang === 'ar' ? 'إغلاق المساعد' : 'Close assistant'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Separate Student vs Teacher Mode Switcher */}
          <div className="border-b border-white/[0.08] bg-[#0B1228] px-4 py-2.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={lang === 'ar' ? 'تبديل وضع المساعد' : 'Assistant mode'}
                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-[#070B18] p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'student'}
                  onClick={() => handleSwitchMode('student')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'student'
                      ? 'bg-violet-500 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'وضع الطالب' : 'Student'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'teacher'}
                  onClick={() => handleSwitchMode('teacher')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'teacher'
                      ? 'bg-sky-500 text-[#050914]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'وضع المعلم' : 'Teacher'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowBranches((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:bg-white/[0.08] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                <span>
                  {showBranches
                    ? lang === 'ar'
                      ? 'إخفاء الفروع'
                      : 'Hide topics'
                    : lang === 'ar'
                      ? 'الفروع التعليمية'
                      : 'Learning paths'}
                </span>
              </button>
            </div>

            {/* Curriculum Grade + Lesson Context Bar */}
            <div className="grid grid-cols-12 gap-2">
              <label className="col-span-5">
                <span className="sr-only">
                  {lang === 'ar' ? 'اختر الصف الدراسي' : 'Select Grade'}
                </span>
                <select
                  value={stage.id}
                  onChange={(e) => handleGradeSelect(e.target.value as GradeId)}
                  className="w-full rounded-lg border border-white/10 bg-[#070B18] px-2.5 py-1.5 text-xs font-medium text-slate-100 focus:border-sky-400 focus:outline-none cursor-pointer"
                >
                  {GRADE_STAGES.map((g) => (
                    <option key={g.id} value={g.id} className="bg-[#0B1226]">
                      {g.shortLabel[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="col-span-7">
                <span className="sr-only">
                  {lang === 'ar' ? 'اختر الدرس الحالي' : 'Select Lesson'}
                </span>
                <select
                  value={lesson.number}
                  onChange={(e) => handleLessonSelect(Number(e.target.value))}
                  className="w-full rounded-lg border border-white/10 bg-[#070B18] px-2.5 py-1.5 text-xs font-medium text-slate-100 focus:border-sky-400 focus:outline-none cursor-pointer"
                >
                  {allStageLessons.map((entry) => (
                    <option
                      key={entry.lesson.number}
                      value={entry.lesson.number}
                      className="bg-[#0B1226]"
                    >
                      {lang === 'ar'
                        ? `درس ${entry.lesson.number}: ${entry.lesson.title.ar}`
                        : `L${entry.lesson.number}: ${entry.lesson.title.en}`}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {mode === 'teacher' && (
              <p className="text-[11px] text-slate-400 leading-snug">
                {lang === 'ar'
                  ? 'وضع المعلم أداة تحضير مفتوحة مرتبطة بالمنهج ولا يتطلب تسجيل دخول.'
                  : 'Teacher Mode is an open curriculum-prep view without account sign-in.'}
              </p>
            )}
          </div>

          {/* Transparent API Status Banner when API Key missing or offline */}
          {apiNotice && (
            <div className="flex items-start justify-between gap-2 border-b border-amber-400/20 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-100">
              <div className="flex items-start gap-2 leading-relaxed">
                <WifiOff
                  className="w-4 h-4 text-amber-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{apiNotice.message}</span>
              </div>
              {lastFailed && (
                <button
                  type="button"
                  onClick={handleRetryLive}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-300/35 bg-amber-400/15 px-2.5 py-1 text-[11px] font-semibold text-amber-100 hover:bg-amber-400/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-3 h-3" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'إعادة المحاولة' : 'Retry'}</span>
                </button>
              )}
            </div>
          )}

          {/* Scrollable Chat Thread + Interactive Branches */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {/* Active Lesson Reference Note */}
            <div className="flex items-center gap-2 text-[11px] text-slate-400 pb-2 border-b border-white/[0.06]">
              <BookOpen className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {lang === 'ar'
                  ? `السياق الحالي: ${stage.shortLabel.ar} · ${unit.title.ar} · الدرس ${lesson.number}`
                  : `Active context: ${stage.shortLabel.en} · ${unit.title.en} · Lesson ${lesson.number}`}
              </span>
            </div>

            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isUser ? 'items-end' : 'items-start'
                  } gap-1.5`}
                >
                  {!isUser && (
                    <span className="text-[11px] font-medium text-slate-400 px-1">
                      {sourceLabel(msg.source)}
                    </span>
                  )}

                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-gradient-to-l from-indigo-600 to-violet-600 text-white'
                        : 'border border-white/[0.09] bg-[#0F1730] text-slate-100'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Interactive Follow-Up Suggestions */}
                  {!isUser && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1 max-w-[95%]">
                      {msg.suggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={isLoading}
                          onClick={() => void sendMessage(suggestion, msg.branchId)}
                          className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1.5 text-start text-xs font-medium text-sky-200 hover:bg-sky-500/20 hover:border-sky-300/40 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Interactive Educational Branches Grid */}
            {showBranches && (
              <div className="pt-1 space-y-2">
                <p className="text-xs font-semibold text-slate-300">
                  {mode === 'student'
                    ? lang === 'ar'
                      ? 'اختر مسارًا تعليميًا لنبدأ معًا:'
                      : 'Choose a learning path to begin:'
                    : lang === 'ar'
                      ? 'أدوات دعم المعلم للدرس المحدد:'
                      : 'Teacher prep tools for this lesson:'}
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {branches.map((branch, index) => (
                    <button
                      key={branch.id}
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        void sendMessage(branch.starterPrompt[lang], branch.id)
                      }
                      className="group flex items-start justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0D152C] px-3.5 py-2.5 text-start hover:border-violet-400/40 hover:bg-[#131E3E] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <div className="min-w-0">
                        <span className="block text-xs sm:text-sm font-semibold text-white group-hover:text-sky-200 transition-colors">
                          <span className="font-mono text-[11px] text-violet-300 me-2 tabular-nums">
                            0{index + 1}.
                          </span>
                          {branch.label[lang]}
                        </span>
                        <span className="block text-[11px] text-slate-400 mt-0.5">
                          {branch.shortHint[lang]}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Thinking / Loading Indicator */}
            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2.5 rounded-xl border border-violet-400/20 bg-[#0F1730] px-4 py-3 text-xs text-violet-200 w-fit"
              >
                <Loader2 className="w-4 h-4 animate-spin text-sky-300" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'INNOVA AI يفكّر في أفضل خطوة لك...'
                    : 'INNOVA AI is thinking of the best next step...'}
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Child Safety Micro-Notice + Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-white/[0.08] bg-[#0B1228] px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 mb-2 px-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'مساحة آمنة: لا تشارك اسمك الكامل أو رقم هاتفك.'
                    : 'Safe space: never share your full name or phone number.'}
                </span>
              </span>
              {inputValue.length > 420 && (
                <span className="font-mono tabular-nums text-amber-300">
                  {inputValue.length}/{MAX_MESSAGE_LENGTH}
                </span>
              )}
            </div>

            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={inputValue}
                maxLength={MAX_MESSAGE_LENGTH}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                placeholder={
                  mode === 'student'
                    ? lang === 'ar'
                      ? 'اكتب سؤالك أو فكرتك هنا...'
                      : 'Type your question or idea here...'
                    : lang === 'ar'
                      ? 'اكتب ما تريد تجهيزه للدرس...'
                      : 'Ask for objectives, activities, or rubric ideas...'
                }
                aria-label={
                  lang === 'ar' ? 'رسالتك إلى INNOVA AI' : 'Your message to INNOVA AI'
                }
                className="flex-1 resize-none rounded-xl border border-white/12 bg-[#070B18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none max-h-28 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || inputValue.trim().length === 0}
                aria-label={lang === 'ar' ? 'إرسال الرسالة' : 'Send message'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-l from-indigo-500 to-sky-500 text-white hover:brightness-110 transition-all shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </aside>
      )}
    </>
  );
}
