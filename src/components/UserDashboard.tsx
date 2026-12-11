import { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  SlidersHorizontal,
  Target,
} from 'lucide-react';
import type { Difficulty, Question, QuizMode, TestAttempt, UserAccount } from '../types';

interface UserDashboardProps {
  user: UserAccount;
  questions: Question[];
  attempts: TestAttempt[];
  onStartQuiz: (config: {
    specialty: string;
    difficulty: 'All' | Difficulty;
    mode: QuizMode;
    count: number;
  }) => void;
  onViewHistory: () => void;
}

export function UserDashboard({
  user,
  questions,
  attempts,
  onStartQuiz,
  onViewHistory,
}: UserDashboardProps) {
  const [specialty, setSpecialty] = useState<string>('All');
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const [mode, setMode] = useState<QuizMode>('Tutor');
  const [count, setCount] = useState<number>(10);

  const userAttempts = useMemo(
    () => attempts.filter((a) => a.userId === user.id),
    [attempts, user.id]
  );

  const stats = useMemo(() => {
    const answeredMap = new Map<number, boolean>();
    let totalCorrect = 0;
    let totalAnswered = 0;

    for (const att of userAttempts) {
      for (const qId of att.questionIds) {
        const chosen = att.answers[qId];
        if (!chosen) continue;
        const q = questions.find((item) => item.id === qId);
        const isCorrect = q ? chosen === q.correctLetter : false;
        answeredMap.set(qId, isCorrect);
        totalAnswered += 1;
        if (isCorrect) totalCorrect += 1;
      }
    }

    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const uniqueSeen = answeredMap.size;

    const specialtyNames = Array.from(new Set(questions.map((q) => q.specialty)));
    const bySpecialty = specialtyNames.map((spec) => {
      const specQuestions = questions.filter((q) => q.specialty === spec);
      let seen = 0;
      let correct = 0;
      for (const sq of specQuestions) {
        if (answeredMap.has(sq.id)) {
          seen += 1;
          if (answeredMap.get(sq.id)) correct += 1;
        }
      }
      return {
        name: spec,
        total: specQuestions.length,
        seen,
        correct,
        accuracy: seen > 0 ? Math.round((correct / seen) * 100) : 0,
      };
    });

    return {
      totalSessions: userAttempts.length,
      totalAnswered,
      accuracy,
      uniqueSeen,
      bySpecialty,
    };
  }, [userAttempts, questions]);

  const availablePoolCount = useMemo(() => {
    return questions.filter((q) => {
      if (specialty !== 'All' && q.specialty !== specialty) return false;
      if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
      return true;
    }).length;
  }, [questions, specialty, difficulty]);

  const specialties = useMemo(
    () => Array.from(new Set(questions.map((q) => q.specialty))),
    [questions]
  );

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-600 p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium">
            <Target className="h-3.5 w-3.5" />
            {user.targetExam} • Exam Date: {user.examDate}
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, {user.name}</h1>
          <p className="mt-1 text-sm text-sky-100">
            Track your specialty accuracy, launch timed mocks, and review every clinical explanation.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onStartQuiz({
              specialty: 'All',
              difficulty: 'All',
              mode: 'Tutor',
              count: Math.min(10, questions.length),
            })
          }
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-sky-700 shadow-sm transition hover:bg-sky-50"
        >
          <Play className="h-4 w-4 fill-current" />
          Quick 10-Question Practice
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">Overall Accuracy</span>
            <Award className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{stats.accuracy}%</div>
          <p className="mt-1 text-xs text-slate-500">Across {stats.totalAnswered} answered items</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">Bank Coverage</span>
            <BookOpen className="h-4 w-4 text-sky-600" />
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900">
            {stats.uniqueSeen}
            <span className="text-lg font-medium text-slate-400"> / {questions.length}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Unique questions attempted</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">Completed Tests</span>
            <CheckCircle2 className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{stats.totalSessions}</div>
          <button
            type="button"
            onClick={onViewHistory}
            className="mt-1 text-xs font-medium text-sky-600 hover:underline"
          >
            View full test history →
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">Study Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900">4 days</div>
          <p className="mt-1 text-xs text-slate-500">Consistent daily revision</p>
        </div>
      </div>

      {/* Main Grid: Quiz Builder + Specialty Performance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Quiz Session Builder */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="mb-4 flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-sky-600" />
            <h2 className="text-lg font-semibold text-slate-900">Create Practice Session</h2>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (availablePoolCount === 0) return;
              onStartQuiz({
                specialty,
                difficulty,
                mode,
                count: Math.min(count, availablePoolCount),
              });
            }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="quiz-specialty" className="mb-1.5 block text-sm font-medium text-slate-700">
                Specialty
              </label>
              <select
                id="quiz-specialty"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
              >
                <option value="All">All Loaded Specialties ({questions.length} Qs)</option>
                {specialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec} ({questions.filter((q) => q.specialty === spec).length} Qs)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quiz-difficulty" className="mb-1.5 block text-sm font-medium text-slate-700">
                Difficulty
              </label>
              <select
                id="quiz-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'All' | Difficulty)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
              >
                <option value="All">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Difficult">Difficult</option>
              </select>
            </div>

            <fieldset>
              <legend className="mb-1.5 block text-sm font-medium text-slate-700">Study Mode</legend>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Tutor', 'Timed Exam'] as QuizMode[]).map((m) => (
                  <label
                    key={m}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                      mode === m
                        ? 'border-sky-600 bg-sky-50 text-sky-700 ring-1 ring-sky-600'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="quizMode"
                      value={m}
                      checked={mode === m}
                      onChange={() => setMode(m)}
                      className="sr-only"
                    />
                    {m === 'Tutor' ? <BookOpen className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                    {m}
                  </label>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">
                {mode === 'Tutor'
                  ? 'Instant feedback & full guideline explanations after each question.'
                  : 'Simulates real exam conditions with countdown timer & review at the end.'}
              </p>
            </fieldset>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="quiz-count" className="text-sm font-medium text-slate-700">
                  Number of questions
                </label>
                <span className="text-xs font-semibold text-sky-700">
                  {Math.min(count, availablePoolCount)} of {availablePoolCount} matching
                </span>
              </div>
              <input
                id="quiz-count"
                type="range"
                min={1}
                max={Math.max(1, availablePoolCount)}
                value={Math.min(count, Math.max(1, availablePoolCount))}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <button
              type="submit"
              disabled={availablePoolCount === 0}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Play className="h-4 w-4 fill-current" />
              Start {mode} Session ({Math.min(count, availablePoolCount)} Qs)
            </button>
          </form>
        </section>

        {/* Specialty Performance & Recent Activity */}
        <section className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-sky-600" />
                <h2 className="text-lg font-semibold text-slate-900">Performance by Specialty</h2>
              </div>
              <span className="text-xs text-slate-500">Live from completed tests</span>
            </div>

            <div className="space-y-4">
              {stats.bySpecialty.map((spec) => (
                <div key={spec.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800">{spec.name}</span>
                    <span className="text-xs text-slate-500">
                      {spec.seen}/{spec.total} seen •{' '}
                      <strong className="text-slate-900">{spec.accuracy}% accuracy</strong>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${
                        spec.accuracy >= 75
                          ? 'bg-emerald-500'
                          : spec.accuracy >= 50
                            ? 'bg-amber-500'
                            : 'bg-sky-500'
                      }`}
                      style={{ width: `${spec.seen === 0 ? 0 : Math.max(6, spec.accuracy)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">Recent Test Activity</h2>
              <button
                type="button"
                onClick={onViewHistory}
                className="text-xs font-semibold text-sky-600 hover:underline"
              >
                See all →
              </button>
            </div>
            {userAttempts.length === 0 ? (
              <p className="text-sm text-slate-500">No tests completed yet. Start a practice session!</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {userAttempts.slice(0, 3).map((att) => {
                  const pct = Math.round((att.score / att.total) * 100);
                  return (
                    <li key={att.id} className="flex items-center justify-between py-3">
                      <div>
                        <div className="text-sm font-medium text-slate-900">
                          {att.specialtyFilter} ({att.mode})
                        </div>
                        <div className="text-xs text-slate-500">
                          {new Date(att.dateIso).toLocaleDateString()} • {att.total} questions •{' '}
                          {Math.floor(att.durationSeconds / 60)}m {att.durationSeconds % 60}s
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          pct >= 70
                            ? 'bg-emerald-100 text-emerald-700'
                            : pct >= 50
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {att.score}/{att.total} ({pct}%)
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
