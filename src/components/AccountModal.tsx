import { useEffect, useRef, useState } from 'react';
import { UserPlus, Users, X, ShieldCheck, GraduationCap } from 'lucide-react';
import type { UserAccount } from '../types';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  users: UserAccount[];
  currentUserId: string;
  onSelectUser: (id: string) => void;
  onCreateUser: (input: { name: string; email: string; targetExam: string; examDate: string }) => void;
}

export function AccountModal({
  open,
  onClose,
  users,
  currentUserId,
  onSelectUser,
  onCreateUser,
}: AccountModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [targetExam, setTargetExam] = useState('MRCP Part 1');
  const [examDate, setExamDate] = useState('2027-04-15');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter both your full name and email address.');
      return;
    }
    onCreateUser({
      name: name.trim(),
      email: email.trim(),
      targetExam,
      examDate,
    });
    setName('');
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="account-modal-title"
      className="m-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Users className="h-5 w-5 text-sky-600" />
          <h1 id="account-modal-title" className="text-lg font-semibold text-slate-900">
            Account &amp; Profile Switcher
          </h1>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-6 p-6">
        <section>
          <h2 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Switch Active Demo Account
          </h2>
          <div className="grid gap-2.5">
            {users.map((u) => {
              const active = u.id === currentUserId;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    onSelectUser(u.id);
                    onClose();
                  }}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-600'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full ${
                        u.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      {u.role === 'admin' ? (
                        <ShieldCheck className="h-5 w-5" />
                      ) : (
                        <GraduationCap className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{u.name}</div>
                      <div className="text-xs text-slate-500">
                        {u.email} • {u.targetExam}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      u.role === 'admin'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {u.role === 'admin' ? 'Admin' : 'Student'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <hr className="border-slate-200" />

        <section>
          <div className="mb-3 flex items-center gap-2">
            <UserPlus className="h-4 w-4 text-sky-600" />
            <h2 className="text-sm font-semibold text-slate-900">Create New Student Account</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            {error && (
              <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="new-name" className="mb-1 block text-sm font-medium text-slate-700">
                Full name <span className="text-rose-600">*</span>
              </label>
              <input
                id="new-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Dr. Bilal Ahmed"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="new-email" className="mb-1 block text-sm font-medium text-slate-700">
                Email address <span className="text-rose-600">*</span>
              </label>
              <input
                id="new-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="bilal@doctors.org.uk"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="new-exam" className="mb-1 block text-sm font-medium text-slate-700">
                  Target exam
                </label>
                <select
                  id="new-exam"
                  name="targetExam"
                  value={targetExam}
                  onChange={(e) => setTargetExam(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  <option value="MRCP Part 1">MRCP Part 1</option>
                  <option value="MRCGP AKT">MRCGP AKT</option>
                  <option value="UKMLA / PLAB 1">UKMLA / PLAB 1</option>
                </select>
              </div>
              <div>
                <label htmlFor="new-date" className="mb-1 block text-sm font-medium text-slate-700">
                  Exam sitting date
                </label>
                <input
                  id="new-date"
                  name="examDate"
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Create &amp; Switch Account
              </button>
            </div>
          </form>
        </section>
      </div>
    </dialog>
  );
}
