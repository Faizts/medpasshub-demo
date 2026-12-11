export type Difficulty = 'Easy' | 'Moderate' | 'Difficult';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
  rationale?: string;
}

export interface Question {
  id: number;
  specialty: string;
  subtopic: string;
  difficulty: Difficulty;
  title: string;
  vignette: string;
  leadIn: string;
  options: QuestionOption[];
  correctLetter: OptionLetter;
  explanation: string;
  learningPoint?: string;
  reference: string;
  qaStatus?: 'verified' | 'needs_review';
  qaNote?: string;
}

export interface SpecialtyTarget {
  name: string;
  originalCount: number;
  targetCount: number;
}

export type QuizMode = 'Tutor' | 'Timed Exam';

export interface TestAttempt {
  id: string;
  userId: string;
  userName: string;
  dateIso: string;
  mode: QuizMode;
  specialtyFilter: string;
  difficultyFilter: string;
  questionIds: number[];
  answers: Record<number, OptionLetter>;
  flaggedIds: number[];
  durationSeconds: number;
  score: number;
  total: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  targetExam: string;
  examDate: string;
  createdAt: string;
}
