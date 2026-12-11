import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Clock,
  Flag,
  FlaskConical,
  Lightbulb,
  Sparkles,
  Strikethrough,
  X,
  XCircle,
} from 'lucide-react';
import { LAB_RANGES } from '../data/labRanges';
import type { OptionLetter, Question, QuizMode, TestAttempt } from '../types';

interface QuizEngineProps {
  questions: Question[];
  mode: QuizMode;
  specialtyFilter: string;
  difficultyFilter: string;
  reviewAttempt?: TestAttempt | null;
  onComplete: (result: {
    answers: Record<number, OptionLetter>;
    flaggedIds: number[];
    durationSeconds: number;
    score: number;
  }) => void;
  onExit: () => void;
}

export function QuizEngine({
  questions,
  mode,
  specialtyFilter,
  difficultyFilter,
  reviewAttempt,
  onComplete,
  onExit,
}: QuizEngineProps) {
  const isReviewMode = Boolean(reviewAttempt);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, OptionLetter>>(
    () => reviewAttempt?.answers ?? {}
  );
  const [revealed, setRevealed] = useState<Record<number, boolean>>(() => {
    if (!reviewAttempt) return {};
    const map: Record<number, boolean> = {};
    for (const q of questions) map[q.id] = true;
    return map;
  });
  const [flaggedIds, setFlaggedIds] = useState<number[]>(() => reviewAttempt?.flaggedIds ?? []);
  const [striked, setStriked] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(isReviewMode);
  const [showAiSummary, setShowAiSummary] = useState(false);

  const labDialogRef = useRef<HTMLDialogElement>(null);
  const [labOpen, setLabOpen] = useState(false);

  useEffect(() => {
    const dialog = labDialogRef.current;
    if (!dialog) return;
    if (labOpen && !dialog.open) dialog.showModal();
    else if (!labOpen && dialog.open) dialog.close();
  }, [labOpen]);

  const totalTimedSeconds = questions.length * 60;

  useEffect(() => {
    if (submitted || isReviewMode) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, isReviewMode]);

  const currentQ = questions[currentIndex];
  if (!currentQ) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">No questions matched this filter.</p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const chosen = answers[currentQ.id];
  const isRevealed = Boolean(revealed[currentQ.id]) || submitted;

  const handleSelectOption = (letter: OptionLetter) => {
    if (submitted) return;
    if (mode === 'Tutor' && revealed[currentQ.id]) return;

    setAnswers((prev) => ({ ...prev, [currentQ.id]: letter }));
    if (mode === 'Tutor') {
      setRevealed((prev) => ({ ...prev, [currentQ.id]: true }));
    }
  };

  const toggleFlag = (id: number) => {
    setFlaggedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleStrike = (qId: number, letter: OptionLetter) => {
    const key = `${qId}-${letter}`;
    setStriked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFinish = () => {
    let score = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctLetter) score += 1;
    }
    setSubmitted(true);
    const allRevealed: Record<number, boolean> = {};
    for (const q of questions) allRevealed[q.id] = true;
    setRevealed(allRevealed);
    if (!isReviewMode) {
      onComplete({
        answers,
        flaggedIds,
        durationSeconds: elapsedSeconds,
        score,
      });
    }
  };

  const formatTime = (secs: number) => {
    const abs = Math.max(0, secs);
    const m = Math.floor(abs / 60);
    const s = abs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const displaySeconds =
    mode === 'Timed Exam' && !isReviewMode
      ? Math.max(0, totalTimedSeconds - elapsedSeconds)
      : elapsedSeconds;

  const scoreCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctLetter ? 1 : 0),
    0
  );

  return (
    <div className="space-y-5">
      {/* Top Quiz Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isReviewMode ? 'Back to History' : 'Exit'}
          </button>
          <div className="text-sm font-semibold text-slate-900">
            Question {currentIndex + 1} of {questions.length}
          </div>
          <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 sm:inline-block">
            {specialtyFilter} • {difficultyFilter} • {isReviewMode ? 'Review Mode' : mode}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
            <Clock className="h-3.5 w-3.5 text-sky-600" />
            {formatTime(displaySeconds)}
          </div>

          <button
            type="button"
            onClick={() => setLabOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <FlaskConical className="h-3.5 w-3.5 text-cyan-600" />
            Lab Ranges
          </button>

          <button
            type="button"
            onClick={() => toggleFlag(currentQ.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              flaggedIds.includes(currentQ.id)
                ? 'border-amber-400 bg-amber-50 text-amber-700'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            {flaggedIds.includes(currentQ.id) ? 'Flagged' : 'Flag'}
          </button>

          {!submitted && (
            <button
              type="button"
              onClick={handleFinish}
              className="rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
            >
              Finish &amp; Score
            </button>
          )}
        </div>
      </div>

      {/* Summary Banner after finishing */}
      {submitted && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            <div>
              <div className="text-sm font-bold text-emerald-950">
                Session Complete — Score: {scoreCount}/{questions.length} (
                {Math.round((scoreCount / questions.length) * 100)}%)
              </div>
              <div className="text-xs text-emerald-800">
                {isReviewMode
                  ? 'Reviewing saved attempt from your Past Test History.'
                  : 'Saved to your Activity Dashboard and Past Test History.'}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onExit}
            className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Return to Dashboard
          </button>
        </div>
      )}

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Question & Options */}
        <div className="space-y-5 lg:col-span-8">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
                {currentQ.specialty}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                {currentQ.subtopic}
              </span>
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  currentQ.difficulty === 'Easy'
                    ? 'bg-emerald-50 text-emerald-700'
                    : currentQ.difficulty === 'Moderate'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-rose-50 text-rose-700'
                }`}
              >
                {currentQ.difficulty}
              </span>
              <span className="ml-auto text-xs font-medium text-slate-400">
                Q#{currentQ.id}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900">{currentQ.title}</h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {currentQ.vignette.split('\n\n').map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>

            <p className="mt-5 font-semibold text-slate-900">{currentQ.leadIn}</p>

            {/* Options A-E */}
            <div className="mt-4 space-y-2.5">
              {currentQ.options.map((opt) => {
                const isSelected = chosen === opt.letter;
                const isCorrect = opt.letter === currentQ.correctLetter;
                const isStruck = Boolean(striked[`${currentQ.id}-${opt.letter}`]);

                let cardStyle = 'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40';
                if (isRevealed) {
                  if (isCorrect) {
                    cardStyle = 'border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500';
                  } else if (isSelected && !isCorrect) {
                    cardStyle = 'border-rose-400 bg-rose-50/80 ring-1 ring-rose-400';
                  } else {
                    cardStyle = 'border-slate-200 bg-slate-50/60 opacity-85';
                  }
                } else if (isSelected) {
                  cardStyle = 'border-sky-600 bg-sky-50 ring-1 ring-sky-600';
                }

                return (
                  <div key={opt.letter} className="flex items-stretch gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectOption(opt.letter)}
                      className={`flex flex-1 items-center gap-3 rounded-xl border p-3.5 text-left transition ${cardStyle}`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          isRevealed && isCorrect
                            ? 'bg-emerald-600 text-white'
                            : isRevealed && isSelected && !isCorrect
                              ? 'bg-rose-600 text-white'
                              : isSelected
                                ? 'bg-sky-600 text-white'
                                : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {opt.letter}
                      </span>
                      <span
                        className={`flex-1 text-sm text-slate-800 ${
                          isStruck && !isRevealed ? 'line-through opacity-45' : ''
                        }`}
                      >
                        {opt.text}
                      </span>
                      {isRevealed && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {isRevealed && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                      )}
                    </button>
                    {!isRevealed && (
                      <button
                        type="button"
                        onClick={() => toggleStrike(currentQ.id, opt.letter)}
                        title="Strike out option"
                        aria-label={`Strike out option ${opt.letter}`}
                        className={`rounded-xl border px-2.5 text-slate-400 transition hover:bg-slate-50 hover:text-slate-700 ${
                          isStruck ? 'border-slate-400 bg-slate-100 text-slate-700' : 'border-slate-200'
                        }`}
                      >
                        <Strikethrough className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </article>

          {/* Explanation Panel */}
          {isRevealed && (
            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {chosen === currentQ.correctLetter ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" />
                      Correct Answer ({currentQ.correctLetter})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">
                      <XCircle className="h-4 w-4" />
                      {chosen ? `You selected ${chosen}` : 'Unanswered'} • Correct Answer:{' '}
                      {currentQ.correctLetter}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAiSummary((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {showAiSummary ? 'Hide AI High-Yield Pearl' : 'AI High-Yield Pearl'}
                </button>
              </div>

              {showAiSummary && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm text-indigo-950">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-bold tracking-wide text-indigo-700 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI Revision Summary (Proposal 1 Demo Feature)
                  </div>
                  <p>
                    <strong>Exam takeaway:</strong> For <em>{currentQ.title}</em> ({currentQ.subtopic}),
                    focus on the distinguishing stem clues pointing to{' '}
                    <strong>
                      {currentQ.options.find((o) => o.letter === currentQ.correctLetter)?.text}
                    </strong>
                    . Reference: {currentQ.reference}.
                  </p>
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold text-slate-900">Explanation of the correct answer</h3>
                <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {currentQ.explanation.split('\n\n').map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900">Why the other options are incorrect</h3>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {currentQ.options
                    .filter((o) => o.letter !== currentQ.correctLetter)
                    .map((o) => (
                      <li key={o.letter} className="rounded-xl bg-slate-50 p-3">
                        <span className="font-semibold text-slate-900">
                          {o.letter}. {o.text}
                        </span>
                        <p className="mt-1 text-slate-600">
                          {o.rationale ?? 'Distractor rationale pending editorial review in Admin CMS.'}
                        </p>
                      </li>
                    ))}
                </ul>
              </div>

              {currentQ.learningPoint && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-950">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <span className="font-bold">MRCP Part 1 Learning Point: </span>
                    {currentQ.learningPoint}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <BookMarked className="h-4 w-4 text-sky-600" />
                <span>
                  <strong>Reference:</strong> {currentQ.reference}
                </span>
              </div>
            </section>
          )}

          {/* Prev / Next Controls */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                setCurrentIndex((i) => Math.max(0, i - 1));
                setShowAiSummary(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <button
              type="button"
              disabled={currentIndex === questions.length - 1}
              onClick={() => {
                setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
                setShowAiSummary(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Sidebar: Question Navigator */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-slate-900">Question Navigator</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {Object.keys(answers).length} of {questions.length} answered
            </p>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const ans = answers[q.id];
                const rev = Boolean(revealed[q.id]) || submitted;
                const isFlagged = flaggedIds.includes(q.id);
                const isActive = idx === currentIndex;

                let btnClass = 'border-slate-200 bg-slate-50 text-slate-700';
                if (rev && ans) {
                  btnClass =
                    ans === q.correctLetter
                      ? 'border-emerald-500 bg-emerald-100 text-emerald-800'
                      : 'border-rose-400 bg-rose-100 text-rose-800';
                } else if (ans) {
                  btnClass = 'border-sky-500 bg-sky-100 text-sky-800';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowAiSummary(false);
                    }}
                    className={`relative flex h-10 items-center justify-center rounded-lg border text-xs font-bold transition ${btnClass} ${
                      isActive ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                    {isFlagged && (
                      <span
                        aria-label="Flagged"
                        className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* Lab Values Native Modal */}
      <dialog
        ref={labDialogRef}
        onClose={() => setLabOpen(false)}
        aria-labelledby="lab-dialog-title"
        className="m-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-cyan-600" />
            <h1 id="lab-dialog-title" className="text-lg font-semibold text-slate-900">
              Normal Adult Reference Ranges
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setLabOpen(false)}
            aria-label="Close lab ranges"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto p-6">
          <div className="table-wrapper" tabIndex={0} role="region" aria-label="Lab reference ranges">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                <tr>
                  <th className="px-3 py-2.5">Category</th>
                  <th className="px-3 py-2.5">Investigation</th>
                  <th className="px-3 py-2.5">Reference Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LAB_RANGES.map((row) => (
                  <tr key={row.test}>
                    <td className="px-3 py-2 text-xs font-medium text-slate-500">{row.category}</td>
                    <td className="px-3 py-2 font-medium text-slate-900">{row.test}</td>
                    <td className="px-3 py-2 font-mono text-xs text-slate-700">{row.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </div>
  );
}
