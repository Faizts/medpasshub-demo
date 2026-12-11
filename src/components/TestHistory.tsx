import { Eye, History, RotateCcw } from 'lucide-react';
import type { TestAttempt, UserAccount } from '../types';

interface TestHistoryProps {
  user: UserAccount;
  attempts: TestAttempt[];
  onReviewAttempt: (attempt: TestAttempt) => void;
  onRetryAttempt: (attempt: TestAttempt) => void;
}

export function TestHistory({
  user,
  attempts,
  onReviewAttempt,
  onRetryAttempt,
}: TestHistoryProps) {
  const userAttempts = attempts.filter((a) => a.userId === user.id);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <History className="h-5 w-5 text-sky-600" />
          <div>
            <h1 className="text-xl font-bold text-slate-900">Past Test History</h1>
            <p className="text-xs text-slate-500">
              Complete activity log for {user.name} — review explanations or retry any session.
            </p>
          </div>
        </div>
      </div>

      {userAttempts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          You have not completed any tests yet. Launch a session from the Dashboard to see your history here.
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="history-table-caption"
            className="table-wrapper"
          >
            <table className="w-full min-w-[680px] text-left text-sm">
              <caption id="history-table-caption" className="sr-only">
                Past test attempts for {user.name}
              </caption>
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Specialty</th>
                  <th className="px-5 py-3.5">Mode</th>
                  <th className="px-5 py-3.5">Score</th>
                  <th className="px-5 py-3.5">Duration</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userAttempts.map((att) => {
                  const pct = Math.round((att.score / att.total) * 100);
                  return (
                    <tr key={att.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 text-slate-600">
                        {new Date(att.dateIso).toLocaleString([], {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </td>
                      <th className="px-5 py-3.5 font-medium text-slate-900">
                        {att.specialtyFilter}
                        <span className="ml-2 text-xs font-normal text-slate-500">
                          ({att.difficultyFilter})
                        </span>
                      </th>
                      <td className="px-5 py-3.5">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                          {att.mode}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            pct >= 70
                              ? 'bg-emerald-100 text-emerald-700'
                              : pct >= 50
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {att.score}/{att.total} ({pct}%)
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {Math.floor(att.durationSeconds / 60)}m {att.durationSeconds % 60}s
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onReviewAttempt(att)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Review
                          </button>
                          <button
                            type="button"
                            onClick={() => onRetryAttempt(att)}
                            className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-100"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Retry
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
