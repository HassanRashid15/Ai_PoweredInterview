export interface TechStack {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  description: string;
  icon: string;
  roleType: 'technical' | 'non-technical';
  roleCategory: 'software-development' | 'data-ai' | 'cloud-devops' | 'testing-qa' | 'security-networking' | 'ui-ux-design' | 'emerging-tech' | 'management-operations' | 'business-sales' | 'content-creative' | 'finance-administration' | 'support-roles';
  specificRoles?: string[];
}

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface DifficultyConfig {
  level: DifficultyLevel;
  name: string;
  description: string;
  timePerQuestion: number; // in minutes
  questionCount: number;
  color: string;
  icon: string;
}

export type QuestionType = 'code' | 'scenario' | 'principle' | 'conceptual';

export interface InterviewQuestion {
  id: string;
  question: string;
  type: QuestionType;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number; // in minutes
  expectedAnswer?: string;
  hints?: string[];
  codeExample?: string;
  scenario?: string;
}

export interface CandidateAnswer {
  questionId: string;
  answer: string;
  timestamp: Date;
  isSkipped?: boolean;
}

export interface InterviewSession {
  id: string;
  candidateName: string;
  candidateEmail: string;
  selectedTechStacks: TechStack[];
  difficultyLevel: DifficultyLevel;
  questions: InterviewQuestion[];
  answers: CandidateAnswer[];
  skippedQuestions: string[]; // Array of question IDs that were skipped
  questionEvaluations: QuestionEvaluation[]; // Detailed evaluations for each question
  startTime: Date;
  endTime?: Date;
  status: 'pending' | 'in-progress' | 'completed';
  score?: number;
  feedback?: string;
  totalTimeSpent?: number; // in minutes
}

export interface AIResponse {
  question: string;
  feedback: string;
  score: number;
  suggestions: string[];
}

export interface QuestionEvaluation {
  questionId: string;
  question: string;
  answer: string;
  score: number;
  feedback: string;
  suggestions: string[];
  timeSpent: number; // in minutes
  isSkipped: boolean;
  questionType?: QuestionType;
  difficulty: 'easy' | 'medium' | 'hard';
  expectedAnswer?: string; // The correct/expected answer for this question
}
