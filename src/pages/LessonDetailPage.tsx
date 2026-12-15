import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Circle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EditorialButton } from '../components/Button';
import { StepVisualRenderer } from '../components/learn/interactive/StepVisualRenderer';
import { LessonQuiz } from '../components/learn/LessonQuiz';
import { useUserPreferences } from '../hooks/useUserPreferences';
import { nflDataService } from '../services/nflDataService';

export function LessonDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const lesson = nflDataService.getLessonBySlug(slug);
  const totalLessons = nflDataService.getTotalLessonsCount();
  const { previous, next } = slug ? nflDataService.getAdjacentLessons(slug) : {};

  const {
    completedLessonIds,
    learningProgress,
    recordLessonVisit,
    toggleLessonComplete,
    saveQuizResult,
  } = useUserPreferences();

  const [stepIndex, setStepIndex] = useState(0);
  const [showLearnMore, setShowLearnMore] = useState(false);

  useEffect(() => {
    setStepIndex(0);
    setShowLearnMore(false);
    if (lesson) {
      recordLessonVisit(lesson.id);
    }
  }, [lesson, recordLessonVisit]);

  if (!lesson) {
    return (
      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B5B57]">
          Lesson Not Found
        </p>
        <h1 className="mt-3 font-serif italic text-3xl sm:text-4xl text-[#29211F]">
          We couldn&apos;t find that lesson.
        </h1>
        <p className="mt-3 text-base text-[#6B5B57]">
          Return to the Learn the Game pathway to pick any of the eight lessons.
        </p>
        <div className="mt-8 flex justify-center">
          <EditorialButton to="/learn" variant="primary">
            <ArrowLeft className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>Back to Learn the Game</span>
          </EditorialButton>
        </div>
      </section>
    );
  }

  const isCompleted = completedLessonIds.includes(lesson.id);
  const totalSteps = lesson.steps.length;
  const isQuizView = stepIndex >= totalSteps;
  const currentStep = lesson.steps[Math.min(stepIndex, totalSteps - 1)];
  const savedScore = learningProgress.quizScores?.[lesson.id];

  const handleSelectStep = (idx: number) => {
    setStepIndex(idx);
    setShowLearnMore(false);
  };

  return (
    <div className="bg-[#F7F1E8] text-[#29211F] min-h-full">
      <article className="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {/* Top Utility Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#29211F]/70 hover:text-[#6B1E2E] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            <span>All {totalLessons} Lessons</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#29211F]/65 tabular-nums">
              Lesson {String(lesson.number).padStart(2, '0')} of {String(totalLessons).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => toggleLessonComplete(lesson.id)}
              aria-pressed={isCompleted}
              className={`inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${
                isCompleted
                  ? 'bg-[#3E6B3F] text-[#F7F1E8] shadow-[0_6px_14px_-6px_rgba(62,107,63,0.6)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.9]" aria-hidden="true" />
              ) : (
                <Circle className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
              )}
              <span>{isCompleted ? 'Completed' : 'Mark complete'}</span>
            </button>
          </div>
        </div>

        {/* Rich Editorial Burgundy Lesson Header Banner */}
        <header className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#521422] via-[#6B1E2E] to-[#3B101A] text-[#F7F1E8] shadow-[0_18px_40px_-18px_rgba(41,33,31,0.5)]">
          {/* Subtle decorative pebbled leather football curve accent on right */}
          <svg
            viewBox="0 0 260 140"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-25"
            aria-hidden="true"
          >
            <ellipse cx="215" cy="24" rx="120" ry="68" transform="rotate(-18 215 24)" fill="#291216" stroke="#E9DCCB" strokeOpacity="0.4" strokeWidth="1.5" />
            <path d="M168 38L232 18" stroke="#F7F1E8" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
            <path d="M180 30L184 40M194 25L198 35M208 20L212 30M222 15L226 25" stroke="#F7F1E8" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
          </svg>

          <div className="relative z-10 px-6 sm:px-8 pt-7 pb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="max-w-xl">
              <h1 className="font-serif italic font-semibold text-3xl sm:text-[2.65rem] leading-[1.08] tracking-[-0.02em] text-[#F7F1E8]">
                {lesson.title}
              </h1>
              <p className="mt-2 text-sm sm:text-[15px] text-[#F7F1E8]/85 leading-relaxed">
                {lesson.shortDescription}
              </p>
            </div>

            {/* Step Progress Dots + Quiz Control */}
            <nav aria-label="Lesson steps" className="flex items-center gap-2 shrink-0 self-start sm:self-center">
              {lesson.steps.map((s, idx) => {
                const active = idx === stepIndex;
                const visited = idx < stepIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-label={`Step ${idx + 1}: ${s.title}`}
                    aria-current={active ? 'step' : undefined}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      active
                        ? 'w-7 bg-[#F7F1E8]'
                        : visited
                        ? 'w-2.5 bg-[#C97C6B]'
                        : 'w-2.5 bg-[#F7F1E8]/35 hover:bg-[#F7F1E8]/65'
                    }`}
                  />
                );
              })}
              <button
                type="button"
                onClick={() => handleSelectStep(totalSteps)}
                aria-label="Lesson Quiz"
                aria-current={isQuizView ? 'step' : undefined}
                className={`ml-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all duration-150 ${
                  isQuizView
                    ? 'bg-[#C97C6B] text-[#29211F] shadow-sm'
                    : 'bg-[#F7F1E8] text-[#6B1E2E] hover:bg-[#E9DCCB]'
                }`}
              >
                Quiz
              </button>
            </nav>
          </div>

          {/* Curved Bottom Transition into Warm Cream */}
          <svg
            viewBox="0 0 900 26"
            preserveAspectRatio="none"
            className="w-full h-4 sm:h-5 block -mt-4 relative z-10"
            aria-hidden="true"
          >
            <path d="M0 10C260 28 620 0 900 18V26H0V10Z" fill="#F7F1E8" />
          </svg>
        </header>

        {/* Main Visual Step Stage OR Quiz View */}
        {!isQuizView ? (
          <section aria-live="polite" className="mt-7">
            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B1E2E] tabular-nums">
                Step {stepIndex + 1} of {totalSteps}
              </span>
              <h2 className="mt-1.5 font-serif italic font-semibold text-2xl sm:text-[2rem] text-[#29211F] leading-tight">
                {currentStep.title}
              </h2>
              <p className="mt-2 text-base text-[#29211F]/80 leading-relaxed max-w-2xl">
                {currentStep.summary}
              </p>

              {currentStep.learnMore && (
                <div className="mt-2.5">
                  <button
                    type="button"
                    onClick={() => setShowLearnMore((v) => !v)}
                    aria-expanded={showLearnMore}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#6B1E2E] hover:text-[#4A121E] cursor-pointer py-1"
                  >
                    <span>{showLearnMore ? 'Hide detail' : 'Learn more'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        showLearnMore ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {showLearnMore && (
                    <p className="mt-2 text-sm text-[#29211F]/85 bg-[#E9DCCB]/75 rounded-xl px-4 py-3 max-w-2xl leading-relaxed shadow-[0_6px_16px_-8px_rgba(41,33,31,0.16)]">
                      {currentStep.learnMore}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Interactive Visual */}
            <StepVisualRenderer config={currentStep.visual} />

            {/* Step Controls */}
            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => handleSelectStep(Math.max(0, stepIndex - 1))}
                className={`inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  stepIndex === 0
                    ? 'bg-[#E9DCCB]/40 text-[#29211F]/35 cursor-not-allowed'
                    : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB] shadow-[0_4px_12px_-6px_rgba(41,33,31,0.18)] cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectStep(stepIndex + 1)}
                className="inline-flex items-center gap-2.5 min-h-[42px] px-6 py-2.5 rounded-full bg-[#6B1E2E] text-[#F7F1E8] hover:bg-[#531522] text-sm font-medium cursor-pointer shadow-[0_10px_22px_-8px_rgba(107,30,46,0.55)] transition-all duration-200"
              >
                <span>{stepIndex === totalSteps - 1 ? 'Take the Quiz' : 'Next'}</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : (
          <div className="mt-8">
            {/* Key Takeaway */}
            <aside
              aria-labelledby="key-takeaway-heading"
              className="rounded-2xl bg-[#E9DCCB]/75 p-6 sm:p-7 shadow-[0_10px_26px_-14px_rgba(41,33,31,0.18)]"
            >
              <p
                id="key-takeaway-heading"
                className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B1E2E]"
              >
                Key Takeaway
              </p>
              <p className="mt-2 font-serif italic text-xl sm:text-2xl text-[#29211F] leading-relaxed">
                {lesson.keyTakeaway}
              </p>
            </aside>

            {/* Visual 4-Question Quiz */}
            <LessonQuiz
              lessonId={lesson.id}
              questions={lesson.quiz}
              savedScore={savedScore}
              onCompleteQuiz={(score, total) => saveQuizResult(lesson.id, score, total)}
            />

            <div className="mt-6">
              <button
                type="button"
                onClick={() => handleSelectStep(totalSteps - 1)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#29211F]/70 hover:text-[#6B1E2E] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                <span>Review visual steps</span>
              </button>
            </div>
          </div>
        )}

        {/* Previous / Next Lesson Footer Navigation */}
        <nav
          aria-label="Lesson navigation"
          className="mt-14 pt-8 border-t border-[#29211F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            {previous ? (
              <Link
                to={`/learn/${previous.slug}`}
                className="inline-flex items-center gap-2 min-h-[42px] text-sm font-medium text-[#29211F]/70 hover:text-[#6B1E2E] transition-colors"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                <span>
                  Previous: {previous.number}. {previous.title}
                </span>
              </Link>
            ) : (
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 min-h-[42px] text-sm font-medium text-[#29211F]/70 hover:text-[#6B1E2E] transition-colors"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                <span>Back to Pathway</span>
              </Link>
            )}
          </div>

          <div>
            {next ? (
              <EditorialButton to={`/learn/${next.slug}`} variant="primary">
                <span>Next Lesson: {next.title}</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </EditorialButton>
            ) : (
              <EditorialButton to="/learn" variant="primary">
                <span>Finish &amp; View Pathway</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </EditorialButton>
            )}
          </div>
        </nav>
      </article>
    </div>
  );
}
