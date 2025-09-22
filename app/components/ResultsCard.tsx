'use client';

import React from 'react';
import { CheckCircle, Star, TrendingUp, MessageSquare } from 'lucide-react';

interface ResultsCardProps {
  score: number;
  feedback: string;
  totalQuestions: number;
  answeredQuestions: number;
  skippedQuestions?: number;
  difficultyLevel?: string;
  totalTimeSpent?: number;
  onRestart: () => void;
}

export default function ResultsCard({ 
  score, 
  feedback, 
  totalQuestions, 
  answeredQuestions, 
  skippedQuestions = 0,
  totalTimeSpent,
  onRestart 
}: ResultsCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 90) return 'Outstanding! You have excellent technical knowledge.';
    if (score >= 80) return 'Great job! You have strong technical skills.';
    if (score >= 70) return 'Good work! You have solid technical knowledge.';
    if (score >= 60) return 'Fair performance. Consider reviewing some concepts.';
    return 'Keep learning! Focus on strengthening your technical foundation.';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className={`w-20 h-20 rounded-full ${getScoreBgColor(score)} flex items-center justify-center`}>
            <CheckCircle className={`h-10 w-10 ${getScoreColor(score)}`} />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Interview Complete!</h2>
        <p className="text-gray-600">Thank you for taking the time to complete our technical interview.</p>
      </div>

      {/* Score Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="text-center p-6 bg-gray-50 rounded-lg">
          <div className={`text-4xl font-bold ${getScoreColor(score)} mb-2`}>
            {score}
          </div>
          <div className="text-sm text-gray-600">Overall Score</div>
          <div className="flex justify-center mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(score / 20) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center p-6 bg-gray-50 rounded-lg">
          <div className="text-4xl font-bold text-blue-600 mb-2">
            {answeredQuestions}
          </div>
          <div className="text-sm text-gray-600">Questions Answered</div>
          <div className="text-xs text-gray-500 mt-1">
            out of {totalQuestions} total
            {skippedQuestions > 0 && (
              <span className="block text-orange-600 mt-1">
                ({skippedQuestions} skipped)
              </span>
            )}
          </div>
        </div>

        <div className="text-center p-6 bg-gray-50 rounded-lg">
          <div className="text-4xl font-bold text-green-600 mb-2">
            {totalTimeSpent || 0}
          </div>
          <div className="text-sm text-gray-600">Minutes Spent</div>
          <TrendingUp className="h-6 w-6 text-green-500 mx-auto mt-2" />
        </div>
      </div>

      {/* Performance Message */}
      <div className="mb-8">
        <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
          <p className="text-blue-800 font-medium">
            {getScoreMessage(score)}
          </p>
        </div>
      </div>

      {/* Feedback Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <MessageSquare className="h-5 w-5 mr-2 text-blue-600" />
          Detailed Feedback
        </h3>
        <div className="prose max-w-none">
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {feedback}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onRestart}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Take Another Interview
        </button>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Print Results
        </button>
      </div>

      {/* Footer Note */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          Our team will review your responses and get back to you within 2-3 business days.
        </p>
        <p className="mt-1">
          If you have any questions, please contact us at{' '}
          <a href="mailto:hr@company.com" className="text-blue-600 hover:text-blue-800">
            hr@company.com
          </a>
        </p>
      </div>
    </div>
  );
}
