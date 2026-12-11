import { useEffect, useState } from 'react';
import { INITIAL_QUESTIONS } from '../data/questions';
import type { Question, TestAttempt, UserAccount } from '../types';

const STORAGE_KEYS = {
  questions: 'medpasshub_questions_v1',
  attempts: 'medpasshub_attempts_v1',
  users: 'medpasshub_users_v1',
  currentUserId: 'medpasshub_current_user_v1',
};

const SEED_USERS: UserAccount[] = [
  {
    id: 'user-student-1',
    name: 'Dr. Ayesha Khan',
    email: 'ayesha.khan@nhs.net',
    role: 'student',
    targetExam: 'MRCP Part 1',
    examDate: '2027-03-18',
    createdAt: '2026-12-01T09:00:00Z',
  },
  {
    id: 'user-admin-1',
    name: 'Sanan U (Admin)',
    email: 'admin@medpasshub.com',
    role: 'admin',
    targetExam: 'Platform Admin',
    examDate: '2027-01-01',
    createdAt: '2026-11-20T09:00:00Z',
  },
];

const SEED_ATTEMPTS: TestAttempt[] = [
  {
    id: 'att-seed-1',
    userId: 'user-student-1',
    userName: 'Dr. Ayesha Khan',
    dateIso: '2026-12-09T18:30:00Z',
    mode: 'Tutor',
    specialtyFilter: 'Cardiology',
    difficultyFilter: 'All',
    questionIds: [1, 2, 3, 4, 5],
    answers: { 1: 'D', 2: 'C', 3: 'A', 4: 'D', 5: 'E' },
    flaggedIds: [3],
    durationSeconds: 412,
    score: 4,
    total: 5,
  },
  {
    id: 'att-seed-2',
    userId: 'user-student-1',
    userName: 'Dr. Ayesha Khan',
    dateIso: '2026-12-10T20:15:00Z',
    mode: 'Timed Exam',
    specialtyFilter: 'Endocrinology',
    difficultyFilter: 'Moderate',
    questionIds: [21, 23, 25, 27, 28, 30],
    answers: { 21: 'A', 23: 'C', 25: 'D', 27: 'B', 28: 'A', 30: 'B' },
    flaggedIds: [28],
    durationSeconds: 345,
    score: 5,
    total: 6,
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useMedPassStore() {
  const [questions, setQuestions] = useState<Question[]>(() =>
    loadFromStorage(STORAGE_KEYS.questions, INITIAL_QUESTIONS)
  );
  const [attempts, setAttempts] = useState<TestAttempt[]>(() =>
    loadFromStorage(STORAGE_KEYS.attempts, SEED_ATTEMPTS)
  );
  const [users, setUsers] = useState<UserAccount[]>(() =>
    loadFromStorage(STORAGE_KEYS.users, SEED_USERS)
  );
  const [currentUserId, setCurrentUserId] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.currentUserId, SEED_USERS[0].id)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.questions, JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.attempts, JSON.stringify(attempts));
  }, [attempts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.currentUserId, JSON.stringify(currentUserId));
  }, [currentUserId]);

  const currentUser = users.find((u) => u.id === currentUserId) ?? users[0];

  const addAttempt = (attempt: TestAttempt) => {
    setAttempts((prev) => [attempt, ...prev]);
  };

  const upsertQuestion = (q: Question) => {
    setQuestions((prev) => {
      const exists = prev.some((item) => item.id === q.id);
      if (exists) {
        return prev.map((item) => (item.id === q.id ? q : item));
      }
      return [...prev, q];
    });
  };

  const bulkImportQuestions = (incoming: Question[]) => {
    setQuestions((prev) => {
      const map = new Map<number, Question>();
      for (const q of prev) map.set(q.id, q);
      for (const q of incoming) map.set(q.id, q);
      return Array.from(map.values()).sort((a, b) => a.id - b.id);
    });
  };

  const deleteQuestion = (id: number) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const createUser = (input: { name: string; email: string; targetExam: string; examDate: string }) => {
    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: input.name,
      email: input.email,
      role: 'student',
      targetExam: input.targetExam,
      examDate: input.examDate,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    return newUser;
  };

  const resetDemoData = () => {
    setQuestions(INITIAL_QUESTIONS);
    setAttempts(SEED_ATTEMPTS);
    setUsers(SEED_USERS);
    setCurrentUserId(SEED_USERS[0].id);
  };

  return {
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
  };
}
