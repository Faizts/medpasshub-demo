import { useMemo, useState } from 'react';
import { History, LayoutDashboard, ShieldCheck, Stethoscope, UserCircle2 } from 'lucide-react';
import { AccountModal } from './components/AccountModal';
import { AdminPanel } from './components/AdminPanel';
import { QuizEngine } from './components/QuizEngine';
import { TestHistory } from './components/TestHistory';
import { UserDashboard } from './components/UserDashboard';
import { useMedPassStore } from './store/useMedPassStore';
import type { Difficulty, Question, QuizMode, TestAttempt } from './types';

type AppView = 'dashboard' | 'history' | 'quiz' | 'admin';

export function App() {
  const {
    questions,
    attempts,
    users,
    currentUser,
    setCurrentUserId,
    addAttempt,
    upsertQuestion,
    bulkImportQuestions,
    deleteQuestion,
    createUser,
    resetDemoData,
  } = useMedPassStore();

  const [view, setView] = useState<AppView>('dashboard');
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  const [activeQuiz, setActiveQuiz] = useState<{
    questions: Question[];
    mode: QuizMode;
    specialtyFilter: string;
    difficultyFilter: string;
    reviewAttempt?: TestAttempt | null;
  } | null>(null);

  const handleStartQuiz = (config: {
    specialty: string;
    difficulty: 'All' | Difficulty;
    mode: QuizMode;
    count: number;
  }) => {
    const pool = questions.filter((q) => {
      if (config.specialty !== 'All' && q.specialty !== config.specialty) return false;
      if (config.difficulty !== 'All' && q.difficulty !== config.difficulty) return false;
      return true;
    });
    const selected = pool.slice(0, config.count);
    setActiveQuiz({
      questions: selected,
      mode: config.mode,
      specialtyFilter: config.specialty,
      difficultyFilter: config.difficulty,
      reviewAttempt: null,
    });
    setView('quiz');
  };

  const handleReviewAttempt = (attempt: TestAttempt) => {
    const qs = attempt.questionIds
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is Question => Boolean(q));
    setActiveQuiz({
      questions: qs,
      mode: attempt.mode,
      specialtyFilter: attempt.specialtyFilter,
      difficultyFilter: attempt.difficultyFilter,
      reviewAttempt: attempt,
    });
    setView('quiz');
  };

  const handleRetryAttempt = (attempt: TestAttempt) => {
    const qs = attempt.questionIds
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is Question => Boolean(q));
    setActiveQuiz({
      questions: qs,
      mode: attempt.mode,
      specialtyFilter: attempt.specialtyFilter,
      difficultyFilter: attempt.difficultyFilter,
      reviewAttempt: null,
    });
    setView('quiz');
  };

  const navItems = useMemo(
    () => [
      { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
      { id: 'history' as const, label: 'Past Tests', icon: History },
      { id: 'admin' as const, label: 'Admin CMS', icon: ShieldCheck },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => {
              setActiveQuiz(null);
              setView('dashboard');
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-slate-900">MedPassHub</div>
              <div className="text-[11px] font-medium text-slate-500">
                Medical Exam Q-Bank • Live Demo
              </div>
            </div>
          </button>

          <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isCurrent = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => {
                    if (view === 'quiz') setActiveQuiz(null);
                    setView(item.id);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                    isCurrent
                      ? 'bg-sky-50 text-sky-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setAccountModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
          >
            <UserCircle2 className="h-4 w-4 text-sky-600" />
            <span className="max-w-[120px] truncate">{currentUser.name}</span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 uppercase">
              {currentUser.role}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {view === 'dashboard' && (
          <UserDashboard
            user={currentUser}
            questions={questions}
            attempts={attempts}
            onStartQuiz={handleStartQuiz}
            onViewHistory={() => setView('history')}
          />
        )}

        {view === 'history' && (
          <TestHistory
            user={currentUser}
            attempts={attempts}
            onReviewAttempt={handleReviewAttempt}
            onRetryAttempt={handleRetryAttempt}
          />
        )}

        {view === 'quiz' && activeQuiz && (
          <QuizEngine
            questions={activeQuiz.questions}
            mode={activeQuiz.mode}
            specialtyFilter={activeQuiz.specialtyFilter}
            difficultyFilter={activeQuiz.difficultyFilter}
            reviewAttempt={activeQuiz.reviewAttempt}
            onComplete={(res) => {
              addAttempt({
                id: `att-${Date.now()}`,
                userId: currentUser.id,
                userName: currentUser.name,
                dateIso: new Date().toISOString(),
                mode: activeQuiz.mode,
                specialtyFilter: activeQuiz.specialtyFilter,
                difficultyFilter: activeQuiz.difficultyFilter,
                questionIds: activeQuiz.questions.map((q) => q.id),
                answers: res.answers,
                flaggedIds: res.flaggedIds,
                durationSeconds: res.durationSeconds,
                score: res.score,
                total: activeQuiz.questions.length,
              });
            }}
            onExit={() => {
              const wasReview = Boolean(activeQuiz.reviewAttempt);
              setActiveQuiz(null);
              setView(wasReview ? 'history' : 'dashboard');
            }}
          />
        )}

        {view === 'admin' && (
          <AdminPanel
            questions={questions}
            attempts={attempts}
            users={users}
            onUpsertQuestion={upsertQuestion}
            onBulkImport={bulkImportQuestions}
            onDeleteQuestion={deleteQuestion}
            onResetDemo={resetDemoData}
          />
        )}
      </main>

      <AccountModal
        open={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        users={users}
        currentUserId={currentUser.id}
        onSelectUser={(id) => {
          setCurrentUserId(id);
          const picked = users.find((u) => u.id === id);
          if (picked?.role === 'admin') setView('admin');
          else setView('dashboard');
        }}
        onCreateUser={(input) => {
          createUser(input);
          setView('dashboard');
        }}
      />
    </div>
  );
}

export default App;
