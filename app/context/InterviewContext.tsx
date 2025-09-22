'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { InterviewSession, TechStack, InterviewQuestion, CandidateAnswer, DifficultyLevel, QuestionEvaluation } from '../types';

interface InterviewState {
  currentSession: InterviewSession | null;
  isLoading: boolean;
  error: string | null;
}

type InterviewAction =
  | { type: 'START_INTERVIEW'; payload: { candidateName: string; candidateEmail: string; selectedTechStacks: TechStack[]; difficultyLevel: DifficultyLevel } }
  | { type: 'SET_QUESTIONS'; payload: InterviewQuestion[] }
  | { type: 'ADD_ANSWER'; payload: CandidateAnswer }
  | { type: 'SKIP_QUESTION'; payload: string } // questionId
  | { type: 'ADD_QUESTION_EVALUATION'; payload: QuestionEvaluation }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'COMPLETE_INTERVIEW'; payload: { score: number; feedback: string; totalTimeSpent: number } }
  | { type: 'RESET_INTERVIEW' };

const initialState: InterviewState = {
  currentSession: null,
  isLoading: false,
  error: null,
};

function interviewReducer(state: InterviewState, action: InterviewAction): InterviewState {
  switch (action.type) {
    case 'START_INTERVIEW':
      return {
        ...state,
        currentSession: {
          id: Date.now().toString(),
          candidateName: action.payload.candidateName,
          candidateEmail: action.payload.candidateEmail,
          selectedTechStacks: action.payload.selectedTechStacks,
          difficultyLevel: action.payload.difficultyLevel,
          questions: [],
          answers: [],
          skippedQuestions: [],
          questionEvaluations: [],
          startTime: new Date(),
          status: 'pending',
        },
        error: null,
      };

    case 'SET_QUESTIONS':
      if (!state.currentSession) return state;
      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          questions: action.payload,
          status: 'in-progress',
        },
      };

    case 'ADD_ANSWER':
      if (!state.currentSession) return state;
      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          answers: [...state.currentSession.answers, action.payload],
        },
      };

    case 'SKIP_QUESTION':
      if (!state.currentSession) return state;
      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          skippedQuestions: [...state.currentSession.skippedQuestions, action.payload],
          answers: [...state.currentSession.answers, {
            questionId: action.payload,
            answer: 'Question skipped',
            timestamp: new Date(),
            isSkipped: true
          }],
        },
      };

    case 'ADD_QUESTION_EVALUATION':
      if (!state.currentSession) return state;
      
      const existingEvaluationIndex = state.currentSession.questionEvaluations.findIndex(
        (evalItem) => evalItem.questionId === action.payload.questionId
      );

      let updatedEvaluations: QuestionEvaluation[];

      if (existingEvaluationIndex !== -1) {
        // Update existing evaluation
        updatedEvaluations = state.currentSession.questionEvaluations.map((evalItem, index) =>
          index === existingEvaluationIndex ? action.payload : evalItem
        );
      } else {
        // Add new evaluation
        updatedEvaluations = [...state.currentSession.questionEvaluations, action.payload];
      }

      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          questionEvaluations: updatedEvaluations,
        },
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    case 'COMPLETE_INTERVIEW':
      if (!state.currentSession) return state;
      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          status: 'completed',
          endTime: new Date(),
          score: action.payload.score,
          feedback: action.payload.feedback,
          totalTimeSpent: action.payload.totalTimeSpent,
        },
        isLoading: false,
      };

    case 'RESET_INTERVIEW':
      return initialState;

    default:
      return state;
  }
}

interface InterviewContextType {
  state: InterviewState;
  startInterview: (candidateName: string, candidateEmail: string, selectedTechStacks: TechStack[], difficultyLevel: DifficultyLevel) => void;
  setQuestions: (questions: InterviewQuestion[]) => void;
  addAnswer: (questionId: string, answer: string) => void;
  skipQuestion: (questionId: string) => void;
  addQuestionEvaluation: (evaluation: QuestionEvaluation) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  completeInterview: (score: number, feedback: string, totalTimeSpent: number) => void;
  resetInterview: () => void;
}

const InterviewContext = createContext<InterviewContextType | undefined>(undefined);

export function InterviewProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(interviewReducer, initialState);

  const startInterview = (candidateName: string, candidateEmail: string, selectedTechStacks: TechStack[], difficultyLevel: DifficultyLevel) => {
    dispatch({ type: 'START_INTERVIEW', payload: { candidateName, candidateEmail, selectedTechStacks, difficultyLevel } });
  };

  const setQuestions = (questions: InterviewQuestion[]) => {
    dispatch({ type: 'SET_QUESTIONS', payload: questions });
  };

  const addAnswer = (questionId: string, answer: string) => {
    dispatch({ type: 'ADD_ANSWER', payload: { questionId, answer, timestamp: new Date() } });
  };

  const skipQuestion = (questionId: string) => {
    dispatch({ type: 'SKIP_QUESTION', payload: questionId });
  };

  const addQuestionEvaluation = (evaluation: QuestionEvaluation) => {
    dispatch({ type: 'ADD_QUESTION_EVALUATION', payload: evaluation });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const completeInterview = (score: number, feedback: string, totalTimeSpent: number) => {
    dispatch({ type: 'COMPLETE_INTERVIEW', payload: { score, feedback, totalTimeSpent } });
  };

  const resetInterview = () => {
    dispatch({ type: 'RESET_INTERVIEW' });
  };

  return (
    <InterviewContext.Provider
      value={{
        state,
        startInterview,
        setQuestions,
        addAnswer,
        skipQuestion,
        addQuestionEvaluation,
        setLoading,
        setError,
        completeInterview,
        resetInterview,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}

export function useInterview() {
  const context = useContext(InterviewContext);
  if (context === undefined) {
    throw new Error('useInterview must be used within an InterviewProvider');
  }
  return context;
}
