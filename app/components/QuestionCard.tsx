'use client';

import React, { useState } from 'react';
import { Clock, Lightbulb, Send, Code, Target, BookOpen, Brain, SkipForward } from 'lucide-react';
import Timer from './Timer';
import { QuestionType } from '../types';

interface QuestionCardProps {
  question: {
    id: string;
    question: string;
    type?: QuestionType;
    category: string;
    difficulty: 'easy' | 'medium' | 'hard';
    timeLimit: number;
  };
  questionNumber: number;
  totalQuestions: number;
  onAnswerSubmit: (answer: string) => void;
  onSkipQuestion: () => void;
  isLoading?: boolean;
  canSkip?: boolean;
}

export default function QuestionCard({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswerSubmit, 
  onSkipQuestion,
  isLoading = false,
  canSkip = true
}: QuestionCardProps) {
  const [answer, setAnswer] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [isTimerActive, setIsTimerActive] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim()) {
      setIsTimerActive(false);
      onAnswerSubmit(answer.trim());
      setAnswer('');
    }
  };

  const handleTimeUp = () => {
    if (answer.trim()) {
      onAnswerSubmit(answer.trim());
    } else {
      onAnswerSubmit('No answer provided - time expired');
    }
    setIsTimerActive(false);
  };

  const handleSkip = () => {
    console.log('QuestionCard: Skip button clicked');
    setIsTimerActive(false);
    onSkipQuestion();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getQuestionTypeInfo = (type: QuestionType) => {
    switch (type) {
      case 'code':
        return {
          icon: Code,
          label: 'Code',
          color: 'text-blue-600 bg-blue-100 border-blue-200',
          description: 'Write, debug, or explain code'
        };
      case 'scenario':
        return {
          icon: Target,
          label: 'Scenario',
          color: 'text-purple-600 bg-purple-100 border-purple-200',
          description: 'Real-world problem solving'
        };
      case 'principle':
        return {
          icon: BookOpen,
          label: 'Principle',
          color: 'text-green-600 bg-green-100 border-green-200',
          description: 'Core concepts & best practices'
        };
      case 'conceptual':
        return {
          icon: Brain,
          label: 'Conceptual',
          color: 'text-orange-600 bg-orange-100 border-orange-200',
          description: 'Theoretical understanding'
        };
      default:
        return {
          icon: Brain,
          label: 'General',
          color: 'text-gray-600 bg-gray-100 border-gray-200',
          description: 'General question'
        };
    }
  };

  const hints = [
    "Think about the core concepts and best practices",
    "Consider real-world scenarios and use cases",
    "Explain your thought process step by step"
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-500">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty.toUpperCase()}
          </span>
          {question.type && (() => {
            const typeInfo = getQuestionTypeInfo(question.type);
            const IconComponent = typeInfo.icon;
            return (
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${typeInfo.color} flex items-center`}>
                <IconComponent className="h-3 w-3 mr-1" />
                {typeInfo.label}
              </span>
            );
          })()}
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <Clock className="h-4 w-4 mr-1" />
          <span>{question.timeLimit} minutes</span>
        </div>
      </div>

      {/* Question Content */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {question.question}
        </h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span>
            Category: <span className="font-medium">{question.category}</span>
          </span>
          {question.type && (
            <span className="text-gray-500">
              • {getQuestionTypeInfo(question.type).description}
            </span>
          )}
        </div>
      </div>

      {/* Hints Section */}
      <div className="mb-6">
        <button
          onClick={() => setShowHints(!showHints)}
          className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
        >
          <Lightbulb className="h-4 w-4 mr-1" />
          {showHints ? 'Hide' : 'Show'} Hints
        </button>
        
        {showHints && (
          <div className="mt-2 p-3 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-blue-900 mb-2">Hints:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              {hints.map((hint, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{hint}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Timer */}
      <div className="mb-6">
        <Timer
          timeLimit={question.timeLimit}
          onTimeUp={handleTimeUp}
          isActive={isTimerActive}
        />
      </div>

      {/* Answer Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-2">
            Your Answer
          </label>
          <textarea
            id="answer"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            placeholder="Type your answer here... Be as detailed as possible and explain your reasoning."
            disabled={isLoading}
          />
        </div>

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500">
            {answer.length} characters
          </div>
          <div className="flex space-x-3">
            {canSkip && (
              <button
                type="button"
                onClick={handleSkip}
                disabled={isLoading}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                title={isLoading ? "Processing..." : "Skip this question"}
              >
                <SkipForward className="h-4 w-4 mr-2" />
                Skip Question
              </button>
            )}
            <button
              type="submit"
              disabled={!answer.trim() || isLoading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin -ml-1 mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Answer
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
