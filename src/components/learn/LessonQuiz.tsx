import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { QuizQuestion } from '../../types/nfl';
import { QuizVisualPrompt } from './QuizVisualPrompt';

interface LessonQuizProps {
  lessonId: string;
  questions: QuizQuestion[];
  savedScore?: { score: number; total: number };
  onCompleteQuiz: (score: number, total: number) => void;
}

export function LessonQuiz({
  lessonId,
  questions,
  savedScore,
  onCompleteQuiz,
}: LessonQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setAnswers({});
  }, [lessonId]);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;
  const correctCount = questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0
  );

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return;
    const nextAnswers = { ...answers, [questionId]: optionIndex };
    setAnswers(nextAnswers);

    if (Object.keys(nextAnswers).length === questions.length) {
      const finalScore = questions.reduce(
        (sum, q) => (nextAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
        0
      );
      onCompleteQuiz(finalScore, questions.length);
    }
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <section
      aria-labelledby="lesson-quiz-heading"
      className="mt-10 pt-8 border-t border-[#29211F]/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B1E2E]">
            Quick Check
          </p>
          <h2
            id="lesson-quiz-heading"
            className="mt-1.5 font-serif italic font-semibold text-2xl sm:text-3xl text-[#29211F]"
          >
            Test What You Just Saw
          </h2>
        </div>

        <div className="flex items-center gap-4">
          {savedScore && answeredCount === 0 && (
            <span className="text-xs text-[#3E6B3F] font-semibold tabular-nums">
              Previous best: {savedScore.score}/{savedScore.total}
            </span>
          )}
          <span className="text-sm text-[#29211F]/70 tabular-nums font-medium">
            {answeredCount} / {questions.length} answered
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E9DCCB]/85 text-xs font-semibold text-[#6B1E2E] hover:bg-[#E9DCCB] cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {questions.map((q, qIndex) => {
          const selected = answers[q.id];
          const hasAnswered = selected !== undefined;
          const isCorrect = selected === q.correctIndex;

          return (
            <fieldset
              key={q.id}
              className="bg-[#EFE5D7]/75 rounded-2xl p-5 sm:p-6 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.18)]"
            >
              <legend className="sr-only">
                Question {qIndex + 1}: {q.question}
              </legend>

              <div className="flex items-baseline gap-3">
                <span className="text-xs font-bold text-[#6B1E2E] tabular-nums shrink-0">
                  0{qIndex + 1}
                </span>
                <p className="text-base sm:text-lg font-medium text-[#29211F] leading-snug">
                  {q.question}
                </p>
              </div>

              {q.visualKind && <QuizVisualPrompt kind={q.visualKind} />}

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((option, optIndex) => {
                  const isChosen = selected === optIndex;
                  const isRightAnswer = optIndex === q.correctIndex;

                  let stateClasses =
                    'bg-[#F7F1E8] text-[#29211F] hover:bg-[#E9DCCB] shadow-[0_4px_10px_-6px_rgba(41,33,31,0.18)]';

                  if (hasAnswered) {
                    if (isRightAnswer) {
                      stateClasses =
                        'bg-[#3E6B3F] text-[#F7F1E8] font-medium shadow-[0_8px_18px_-6px_rgba(62,107,63,0.45)]';
                    } else if (isChosen) {
                      stateClasses =
                        'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.45)]';
                    } else {
                      stateClasses =
                        'bg-[#F7F1E8]/55 text-[#29211F]/55';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(q.id, optIndex)}
                      aria-pressed={isChosen}
                      className={`w-full min-h-[44px] px-4 py-3 rounded-xl text-left text-sm flex items-center justify-between gap-3 transition-all duration-150 ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${stateClasses}`}
                    >
                      <span>{option}</span>
                      {hasAnswered && isRightAnswer && (
                        <CheckCircle2
                          className="w-4 h-4 text-[#FACC15] shrink-0 stroke-[2]"
                          aria-label="Correct answer"
                        />
                      )}
                      {hasAnswered && isChosen && !isRightAnswer && (
                        <XCircle
                          className="w-4 h-4 text-[#F7F1E8] shrink-0 stroke-[2]"
                          aria-label="Incorrect choice"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="mt-4 pt-3 border-t border-[#29211F]/10 flex items-start gap-2 text-sm leading-relaxed">
                  <span
                    className={`font-bold shrink-0 ${
                      isCorrect ? 'text-[#3E6B3F]' : 'text-[#6B1E2E]'
                    }`}
                  >
                    {isCorrect ? 'Correct —' : 'Not quite —'}
                  </span>
                  <span className="text-[#29211F]/80">{q.explanation}</span>
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      {allAnswered && (
        <div className="mt-6 bg-[#E9DCCB] rounded-2xl p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-serif italic font-semibold text-2xl text-[#29211F] tabular-nums">
              {correctCount} of {questions.length} correct
            </p>
            <p className="mt-0.5 text-sm text-[#29211F]/75">
              {correctCount === questions.length
                ? 'Clean sweep — you mastered this lesson.'
                : 'Review any explanation above or retry anytime.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#3E6B3F] shrink-0">
            <CheckCircle2 className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            <span>Progress saved</span>
          </div>
        </div>
      )}
    </section>
  );
}
