'use client';

import React, { useState } from 'react';
import { Clock, ChevronDown, ChevronUp, Code, Target, BookOpen, Brain, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { QuestionEvaluation, QuestionType } from '../types';

interface QuestionResultCardProps {
  evaluation: QuestionEvaluation;
  questionNumber: number;
  actualAnswer?: string; // The actual answer from the session
}

export default function QuestionResultCard({ evaluation, questionNumber, actualAnswer }: QuestionResultCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Debug logging
  console.log(`QuestionResultCard ${questionNumber}:`, {
    evaluationAnswer: evaluation.answer,
    actualAnswer: actualAnswer,
    isSkipped: evaluation.isSkipped,
    finalAnswer: actualAnswer || evaluation.answer
  });

  const getQuestionTypeInfo = (type: QuestionType) => {
    switch (type) {
      case 'code':
        return {
          icon: Code,
          label: 'Code',
          color: 'text-blue-600 bg-blue-100 border-blue-200',
        };
      case 'scenario':
        return {
          icon: Target,
          label: 'Scenario',
          color: 'text-purple-600 bg-purple-100 border-purple-200',
        };
      case 'principle':
        return {
          icon: BookOpen,
          label: 'Principle',
          color: 'text-green-600 bg-green-100 border-green-200',
        };
      case 'conceptual':
        return {
          icon: Brain,
          label: 'Conceptual',
          color: 'text-orange-600 bg-orange-100 border-orange-200',
        };
      default:
        return {
          icon: Brain,
          label: 'General',
          color: 'text-gray-600 bg-gray-100 border-gray-200',
        };
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'hard': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="h-4 w-4" />;
    if (score >= 60) return <AlertCircle className="h-4 w-4" />;
    return <XCircle className="h-4 w-4" />;
  };

  const typeInfo = evaluation.questionType ? getQuestionTypeInfo(evaluation.questionType) : null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-500">
              Question {questionNumber}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(evaluation.difficulty)}`}>
              {evaluation.difficulty.toUpperCase()}
            </span>
            {typeInfo && (() => {
              const IconComponent = typeInfo.icon;
              return (
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${typeInfo.color} flex items-center`}>
                  <IconComponent className="h-3 w-3 mr-1" />
                  {typeInfo.label}
                </span>
              );
            })()}
            {evaluation.isSkipped && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-600 border border-orange-200">
                SKIPPED
              </span>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="h-4 w-4 mr-1" />
              <span>{evaluation.timeSpent} min</span>
            </div>
            {!evaluation.isSkipped && (
              <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${getScoreColor(evaluation.score)}`}>
                {getScoreIcon(evaluation.score)}
                <span className="ml-1">{evaluation.score}/100</span>
              </div>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4 text-gray-500" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-500" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Question:</h4>
        <p className="text-sm text-gray-700 mb-4 bg-blue-50 p-3 rounded-md border-l-4 border-blue-400">
          {evaluation.question}
        </p>
        
        <h4 className="text-sm font-medium text-gray-900 mb-2">Your Answer:</h4>
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
            {evaluation.isSkipped ? (
              <span className="text-orange-600 italic font-medium">This question was skipped</span>
            ) : (
              <span className="font-medium">
                {actualAnswer || evaluation.answer || "No answer provided"}
              </span>
            )}
          </p>
        </div>

        {/* Correct/Expected Answer */}
        <h4 className="text-sm font-medium text-gray-900 mb-2 mt-4">Expected Answer:</h4>
        <div className="bg-green-50 p-4 rounded-md border border-green-200">
          <p className="text-sm text-green-800 whitespace-pre-wrap leading-relaxed">
            <span className="font-medium">
              {evaluation.expectedAnswer === 'Generating expected answer...' ? (
                <span className="flex items-center text-blue-600">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating expected answer...
                </span>
              ) : (
                evaluation.expectedAnswer || "This question requires a comprehensive understanding of the topic. A good answer would demonstrate practical knowledge, provide specific examples, and show clear reasoning. Consider reviewing the relevant concepts and best practices for this technology."
              )}
            </span>
          </p>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && !evaluation.isSkipped && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="space-y-4">
            {/* Feedback */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Feedback:</h4>
              <div className="bg-white p-3 rounded-md border">
                <p className="text-sm text-gray-700">{evaluation.feedback}</p>
              </div>
            </div>

            {/* Suggestions */}
            {evaluation.suggestions.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">Suggestions for Improvement:</h4>
                <div className="bg-white p-3 rounded-md border">
                  <ul className="space-y-2">
                    {evaluation.suggestions.map((suggestion, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="mr-2 text-blue-600">•</span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
