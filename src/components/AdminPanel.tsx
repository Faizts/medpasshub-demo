import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Edit3,
  FileUp,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { SPECIALTY_TARGETS } from '../data/specialties';
import type { Difficulty, OptionLetter, Question, TestAttempt, UserAccount } from '../types';

interface AdminPanelProps {
  questions: Question[];
  attempts: TestAttempt[];
  users: UserAccount[];
  onUpsertQuestion: (q: Question) => void;
  onBulkImport: (qs: Question[]) => void;
  onDeleteQuestion: (id: number) => void;
  onResetDemo: () => void;
}

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

function createEmptyQuestion(nextId: number): Question {
  return {
    id: nextId,
    specialty: 'Cardiology',
    subtopic: '',
    difficulty: 'Moderate',
    title: '',
    vignette: '',
    leadIn: 'Which is the most likely diagnosis?',
    options: OPTION_LETTERS.map((letter) => ({ letter, text: '', rationale: '' })),
    correctLetter: 'A',
    explanation: '',
    learningPoint: '',
    reference: '',
    qaStatus: 'verified',
  };
}

const SAMPLE_IMPORT_JSON = `[
  {
    "id": 41,
    "specialty": "Clinical pharmacology and therapeutics",
    "subtopic": "Anticoagulation",
    "difficulty": "Moderate",
    "title": "Reversal of dabigatran-associated major haemorrhage",
    "vignette": "A 76-year-old man taking dabigatran for atrial fibrillation is admitted with an acute upper gastrointestinal bleed and haemodynamic instability.",
    "leadIn": "Which specific reversal agent is indicated?",
    "options": [
      { "letter": "A", "text": "Andexanet alfa", "rationale": "Andexanet alfa reverses factor Xa inhibitors (apixaban, rivaroxaban), not dabigatran." },
      { "letter": "B", "text": "Idarucizumab" },
      { "letter": "C", "text": "Protamine sulfate", "rationale": "Protamine reverses unfractionated heparin." },
      { "letter": "D", "text": "Phytomenadione (vitamin K)", "rationale": "Vitamin K is used for warfarin reversal." },
      { "letter": "E", "text": "Tranexamic acid", "rationale": "Tranexamic acid is an antifibrinolytic, not a specific dabigatran antidote." }
    ],
    "correctLetter": "B",
    "explanation": "Idarucizumab is a humanised monoclonal antibody fragment that binds dabigatran with high affinity and rapidly reverses its anticoagulant effect.",
    "learningPoint": "Dabigatran -> Idarucizumab; Apixaban/Rivaroxaban -> Andexanet alfa.",
    "reference": "NICE TA355 / BNF – Idarucizumab"
  }
]`;

export function AdminPanel({
  questions,
  attempts,
  users,
  onUpsertQuestion,
  onBulkImport,
  onDeleteQuestion,
  onResetDemo,
}: AdminPanelProps) {
  const [tab, setTab] = useState<'questions' | 'roadmap' | 'importer' | 'activity'>('questions');
  const [search, setSearch] = useState('');
  const [specFilter, setSpecFilter] = useState('All');
  const [qaFilter, setQaFilter] = useState<'All' | 'verified' | 'needs_review'>('All');

  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);

  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    const dialog = editDialogRef.current;
    if (!dialog) return;
    if (editingQuestion && !dialog.open) dialog.showModal();
    else if (!editingQuestion && dialog.open) dialog.close();
  }, [editingQuestion]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (specFilter !== 'All' && q.specialty !== specFilter) return false;
      if (qaFilter !== 'All' && (q.qaStatus ?? 'verified') !== qaFilter) return false;
      if (search.trim()) {
        const s = search.toLowerCase();
        return (
          q.title.toLowerCase().includes(s) ||
          q.subtopic.toLowerCase().includes(s) ||
          q.specialty.toLowerCase().includes(s) ||
          String(q.id) === s
        );
      }
      return true;
    });
  }, [questions, specFilter, qaFilter, search]);

  const needsReviewCount = useMemo(
    () => questions.filter((q) => q.qaStatus === 'needs_review').length,
    [questions]
  );

  const totalTargetBank = SPECIALTY_TARGETS.reduce((acc, s) => acc + s.targetCount, 0);

  const handleRunImport = () => {
    try {
      const parsed = JSON.parse(importText) as Partial<Question>[];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        setImportStatus({ type: 'err', msg: 'Please provide a non-empty JSON array of questions.' });
        return;
      }
      let nextId = Math.max(0, ...questions.map((q) => q.id)) + 1;
      const cleaned: Question[] = parsed.map((item) => {
        const id = typeof item.id === 'number' ? item.id : nextId++;
        const opts = (item.options ?? []).map((o) => ({
          ...o,
          text: String(o.text ?? '').replace(/Hide explanation|Correct answer!?/gi, '').trim(),
        }));
        const missingRationales = opts.filter(
          (o) => o.letter !== item.correctLetter && !o.rationale?.trim()
        );
        return {
          id,
          specialty: item.specialty || 'Cardiology',
          subtopic: item.subtopic || 'General',
          difficulty: (item.difficulty as Difficulty) || 'Moderate',
          title: item.title || `Imported Question ${id}`,
          vignette: item.vignette || '',
          leadIn: item.leadIn || 'Which is the most likely diagnosis?',
          options: opts,
          correctLetter: (item.correctLetter as OptionLetter) || 'A',
          explanation: item.explanation || '',
          learningPoint: item.learningPoint,
          reference: item.reference || 'Pending reference',
          qaStatus: missingRationales.length > 0 ? 'needs_review' : 'verified',
          qaNote:
            missingRationales.length > 0
              ? `Auto-QA: Missing distractor rationale for ${missingRationales.map((m) => m.letter).join(', ')}.`
              : undefined,
        };
      });

      onBulkImport(cleaned);
      setImportStatus({
        type: 'ok',
        msg: `Successfully imported ${cleaned.length} question(s) into the live Question Bank.`,
      });
      setImportText('');
    } catch (err) {
      setImportStatus({
        type: 'err',
        msg: `Invalid JSON: ${err instanceof Error ? err.message : 'Parse error'}`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-200 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white sm:flex-row sm:items-center">
        <div>
          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-indigo-500/25 px-3 py-0.5 text-xs font-semibold text-indigo-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            MedPassHub Admin CMS
          </div>
          <h1 className="text-2xl font-bold">Content, QA &amp; Platform Management</h1>
          <p className="mt-1 text-sm text-slate-300">
            Manage all {questions.length} live questions, review PDF QA flags, track 16 specialty targets,
            and bulk-import new batches.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              const nextId = Math.max(0, ...questions.map((q) => q.id)) + 1;
              setEditingQuestion(createEmptyQuestion(nextId));
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-400"
          >
            <Plus className="h-4 w-4" />
            Add Question
          </button>
          <button
            type="button"
            onClick={onResetDemo}
            className="rounded-xl border border-white/20 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            Reset Demo Data
          </button>
        </div>
      </div>

      {/* Admin Sub-nav */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'questions', label: `Question Bank (${questions.length})`, icon: Database },
          { id: 'roadmap', label: `Specialty Targets (16)`, icon: CheckCircle2 },
          { id: 'importer', label: 'Bulk Importer & QA', icon: FileUp },
          { id: 'activity', label: `Student Activity (${attempts.length})`, icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: QUESTION BANK */}
      {tab === 'questions' && (
        <div className="space-y-4">
          {needsReviewCount > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  <strong>{needsReviewCount} questions</strong> from the source PDF have missing or
                  shifted distractor rationales flagged for editorial review.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setQaFilter(qaFilter === 'needs_review' ? 'All' : 'needs_review')}
                className="rounded-lg bg-amber-200/70 px-3 py-1 text-xs font-semibold text-amber-950 hover:bg-amber-200"
              >
                {qaFilter === 'needs_review' ? 'Show All' : 'Filter Needs Review'}
              </button>
            </div>
          )}

          {/* Filters */}
          <search className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by ID, title, specialty, or subtopic..."
                aria-label="Search questions"
                className="w-full rounded-xl border border-slate-300 py-2 pr-3 pl-9 text-sm"
              />
            </div>

            <select
              value={specFilter}
              onChange={(e) => setSpecFilter(e.target.value)}
              aria-label="Filter by specialty"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="All">All Specialties</option>
              {Array.from(new Set(questions.map((q) => q.specialty))).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              value={qaFilter}
              onChange={(e) => setQaFilter(e.target.value as typeof qaFilter)}
              aria-label="Filter by QA status"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="All">All QA Statuses</option>
              <option value="verified">Verified</option>
              <option value="needs_review">Needs Review</option>
            </select>
          </search>

          {/* Table */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="admin-q-caption"
              className="table-wrapper"
            >
              <table className="w-full min-w-[780px] text-left text-sm">
                <caption id="admin-q-caption" className="sr-only">
                  Admin Question Bank
                </caption>
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Title &amp; Subtopic</th>
                    <th className="px-4 py-3">Specialty</th>
                    <th className="px-4 py-3">Difficulty</th>
                    <th className="px-4 py-3">QA Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredQuestions.map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">#{q.id}</td>
                      <th className="px-4 py-3 font-medium text-slate-900">
                        <div>{q.title}</div>
                        <div className="text-xs font-normal text-slate-500">{q.subtopic}</div>
                        {q.qaNote && (
                          <div className="mt-1 text-xs font-normal text-amber-700">{q.qaNote}</div>
                        )}
                      </th>
                      <td className="px-4 py-3 text-xs text-slate-700">{q.specialty}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                            q.difficulty === 'Easy'
                              ? 'bg-emerald-50 text-emerald-700'
                              : q.difficulty === 'Moderate'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {q.difficulty}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {q.qaStatus === 'needs_review' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                            <AlertTriangle className="h-3 w-3" />
                            Needs Review
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingQuestion(structuredClone(q))}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteQuestion(q.id)}
                            aria-label={`Delete question ${q.id}`}
                            className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 16 SPECIALTY TARGETS */}
      {tab === 'roadmap' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Question Bank Expansion Tracker (16 Specialties)
                </h2>
                <p className="text-xs text-slate-500">
                  From Page 1 specification: {questions.length} live of {totalTargetBank} target
                  questions (×5 expansion).
                </p>
              </div>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
                {Math.round((questions.length / totalTargetBank) * 100)}% Complete
              </span>
            </div>

            <div className="table-wrapper" tabIndex={0} role="region" aria-label="Specialty targets">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-4 py-3">Specialty</th>
                    <th className="px-4 py-3">Original Qs</th>
                    <th className="px-4 py-3">Target (×5)</th>
                    <th className="px-4 py-3">Live in Bank</th>
                    <th className="px-4 py-3">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SPECIALTY_TARGETS.map((row) => {
                    const live = questions.filter((q) => q.specialty === row.name).length;
                    const pct = Math.min(100, Math.round((live / row.targetCount) * 100));
                    return (
                      <tr key={row.name}>
                        <th className="px-4 py-2.5 font-medium text-slate-900">{row.name}</th>
                        <td className="px-4 py-2.5 text-slate-600">{row.originalCount}</td>
                        <td className="px-4 py-2.5 font-semibold text-slate-900">{row.targetCount}</td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                              live > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {live}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                              <div className="h-full bg-sky-600" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-xs text-slate-500">{pct}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BULK IMPORTER */}
      {tab === 'importer' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                Bulk Question Importer &amp; Auto-QA
              </h2>
              <p className="text-xs text-slate-500">
                Paste structured JSON batches (generated from Word/PDF) to validate options, strip UI
                artifacts, and publish immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setImportText(SAMPLE_IMPORT_JSON)}
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              Load Sample Question #41
            </button>
          </div>

          {importStatus && (
            <div
              role="status"
              className={`mb-4 rounded-xl px-4 py-3 text-sm font-medium ${
                importStatus.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'bg-rose-50 text-rose-800'
              }`}
            >
              {importStatus.msg}
            </div>
          )}

          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={12}
            placeholder="Paste JSON array of questions here..."
            aria-label="Bulk import JSON"
            className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs text-slate-800"
          />

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleRunImport}
              disabled={!importText.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
            >
              <FileUp className="h-4 w-4" />
              Validate &amp; Import to Live Bank
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: STUDENT ACTIVITY */}
      {tab === 'activity' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="mb-3 text-base font-bold text-slate-900">Registered Accounts ({users.length})</h2>
            <ul className="divide-y divide-slate-100">
              {users.map((u) => (
                <li key={u.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <div className="font-semibold text-slate-900">{u.name}</div>
                    <div className="text-xs text-slate-500">
                      {u.email} • {u.targetExam}
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {u.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="mb-3 text-base font-bold text-slate-900">
              All Student Test Submissions ({attempts.length})
            </h2>
            <ul className="divide-y divide-slate-100">
              {attempts.map((a) => (
                <li key={a.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <div className="font-semibold text-slate-900">
                      {a.userName} — {a.specialtyFilter}
                    </div>
                    <div className="text-xs text-slate-500">
                      {a.mode} • {new Date(a.dateIso).toLocaleString()}
                    </div>
                  </div>
                  <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                    {a.score}/{a.total}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ADD / EDIT QUESTION MODAL */}
      <dialog
        ref={editDialogRef}
        onClose={() => setEditingQuestion(null)}
        aria-labelledby="edit-q-title"
        className="m-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl"
      >
        {editingQuestion && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpsertQuestion(editingQuestion);
              setEditingQuestion(null);
            }}
            className="flex max-h-[85vh] flex-col"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h1 id="edit-q-title" className="text-lg font-bold text-slate-900">
                {questions.some((q) => q.id === editingQuestion.id)
                  ? `Edit Question #${editingQuestion.id}`
                  : `Add Question #${editingQuestion.id}`}
              </h1>
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                aria-label="Close editor"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-6 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-medium text-slate-700">Specialty</label>
                  <select
                    value={editingQuestion.specialty}
                    onChange={(e) =>
                      setEditingQuestion({ ...editingQuestion, specialty: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                  >
                    {SPECIALTY_TARGETS.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-medium text-slate-700">Subtopic</label>
                  <input
                    type="text"
                    required
                    value={editingQuestion.subtopic}
                    onChange={(e) =>
                      setEditingQuestion({ ...editingQuestion, subtopic: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-medium text-slate-700">Difficulty</label>
                  <select
                    value={editingQuestion.difficulty}
                    onChange={(e) =>
                      setEditingQuestion({
                        ...editingQuestion,
                        difficulty: e.target.value as Difficulty,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Difficult">Difficult</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-medium text-slate-700">Question Title</label>
                <input
                  type="text"
                  required
                  value={editingQuestion.title}
                  onChange={(e) =>
                    setEditingQuestion({ ...editingQuestion, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div>
                <label className="mb-1 block font-medium text-slate-700">Clinical Vignette</label>
                <textarea
                  rows={4}
                  required
                  value={editingQuestion.vignette}
                  onChange={(e) =>
                    setEditingQuestion({ ...editingQuestion, vignette: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div>
                <label className="mb-1 block font-medium text-slate-700">Lead-in Question</label>
                <input
                  type="text"
                  required
                  value={editingQuestion.leadIn}
                  onChange={(e) =>
                    setEditingQuestion({ ...editingQuestion, leadIn: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">Options &amp; Distractor Rationales</span>
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-medium text-slate-600">Correct Answer:</label>
                    <select
                      value={editingQuestion.correctLetter}
                      onChange={(e) =>
                        setEditingQuestion({
                          ...editingQuestion,
                          correctLetter: e.target.value as OptionLetter,
                        })
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold"
                    >
                      {OPTION_LETTERS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {editingQuestion.options.map((opt, idx) => (
                  <div key={opt.letter} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-slate-200 text-xs font-bold">
                        {opt.letter}
                      </span>
                      <input
                        type="text"
                        required
                        value={opt.text}
                        placeholder={`Option ${opt.letter} text`}
                        onChange={(e) => {
                          const next = [...editingQuestion.options];
                          next[idx] = { ...opt, text: e.target.value };
                          setEditingQuestion({ ...editingQuestion, options: next });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                      />
                    </div>
                    {opt.letter !== editingQuestion.correctLetter && (
                      <input
                        type="text"
                        value={opt.rationale ?? ''}
                        placeholder={`Why ${opt.letter} is incorrect...`}
                        onChange={(e) => {
                          const next = [...editingQuestion.options];
                          next[idx] = { ...opt, rationale: e.target.value };
                          setEditingQuestion({ ...editingQuestion, options: next });
                        }}
                        className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div>
                <label className="mb-1 block font-medium text-slate-700">
                  Explanation of Correct Answer
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingQuestion.explanation}
                  onChange={(e) =>
                    setEditingQuestion({ ...editingQuestion, explanation: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-medium text-slate-700">
                    Learning Point (Optional)
                  </label>
                  <input
                    type="text"
                    value={editingQuestion.learningPoint ?? ''}
                    onChange={(e) =>
                      setEditingQuestion({ ...editingQuestion, learningPoint: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-medium text-slate-700">Clinical Reference</label>
                  <input
                    type="text"
                    required
                    value={editingQuestion.reference}
                    onChange={(e) =>
                      setEditingQuestion({ ...editingQuestion, reference: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="font-medium text-slate-700">QA Status:</label>
                <select
                  value={editingQuestion.qaStatus ?? 'verified'}
                  onChange={(e) =>
                    setEditingQuestion({
                      ...editingQuestion,
                      qaStatus: e.target.value as 'verified' | 'needs_review',
                      qaNote: e.target.value === 'verified' ? undefined : editingQuestion.qaNote,
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  <option value="verified">Verified</option>
                  <option value="needs_review">Needs Review</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-200 px-6 py-4">
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Save Question
              </button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
}
