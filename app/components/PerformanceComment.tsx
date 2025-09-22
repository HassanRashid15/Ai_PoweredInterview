'use client';

import React from 'react';
import { CheckCircle, AlertCircle, TrendingUp, TrendingDown, Target } from 'lucide-react';

interface PerformanceCommentProps {
  score: number;
  answeredQuestions: number;
  totalQuestions: number;
  skippedQuestions: number;
  difficultyLevel: string;
}

export default function PerformanceComment({ 
  score, 
  answeredQuestions, 
  totalQuestions, 
  skippedQuestions, 
  difficultyLevel 
}: PerformanceCommentProps) {
  const getPerformanceLevel = () => {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    if (score >= 40) return 'fair';
    return 'needs-improvement';
  };

  const getCompletionRate = () => {
    return Math.round((answeredQuestions / totalQuestions) * 100);
  };

  const getPerformanceData = () => {
    const level = getPerformanceLevel();
    // const completionRate = getCompletionRate();
    // const isHighSkipping = skippedQuestions > totalQuestions * 0.3; 

    switch (level) {
      case 'excellent':
        return {
          icon: CheckCircle,
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          iconColor: 'text-green-600',
          title: 'Outstanding Performance!',
          message: `Congratulations! You've demonstrated excellent technical knowledge with a score of ${score}/100. Your strong understanding of ${difficultyLevel.toLowerCase()} concepts and clear communication skills make you a standout candidate.`,
          suggestions: [
            'Continue building on your strong foundation',
            'Consider mentoring others in your areas of expertise',
            'Explore advanced topics to further enhance your skills'
          ]
        };

      case 'good':
        return {
          icon: TrendingUp,
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          iconColor: 'text-blue-600',
          title: 'Good Performance!',
          message: `Well done! You've shown solid technical knowledge with a score of ${score}/100. Your understanding of ${difficultyLevel.toLowerCase()} concepts is good, and with some focused practice, you can reach the next level.`,
          suggestions: [
            'Review areas where you scored lower',
            'Practice more hands-on coding exercises',
            'Focus on explaining your thought process clearly'
          ]
        };

      case 'fair':
        return {
          icon: AlertCircle,
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          iconColor: 'text-yellow-600',
          title: 'Room for Improvement',
          message: `You've shown some understanding with a score of ${score}/100, but there's significant room for growth in your ${difficultyLevel.toLowerCase()} knowledge. Don't be discouraged - this is a learning opportunity!`,
          suggestions: [
            'Focus on fundamental concepts first',
            'Practice coding regularly',
            'Study documentation and best practices',
            'Consider taking structured courses'
          ]
        };

      default: // needs-improvement
        return {
          icon: TrendingDown,
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          iconColor: 'text-red-600',
          title: 'Needs Significant Improvement',
          message: `Your current score of ${score}/100 indicates that you need to strengthen your ${difficultyLevel.toLowerCase()} foundation. This is completely normal for beginners - every expert was once a beginner!`,
          suggestions: [
            'Start with basic concepts and fundamentals',
            'Practice coding every day, even for 30 minutes',
            'Build small projects to apply what you learn',
            'Join coding communities for support and guidance',
            'Consider a structured learning program'
          ]
        };
    }
  };

  const performanceData = getPerformanceData();
  const completionRate = getCompletionRate();
  const isHighSkipping = skippedQuestions > totalQuestions * 0.3;
  const IconComponent = performanceData.icon;

  return (
    <div className={`rounded-lg border-2 ${performanceData.bgColor} ${performanceData.borderColor} p-6 mb-8`}>
      <div className="flex items-start space-x-4">
        <div className={`flex-shrink-0 ${performanceData.iconColor}`}>
          <IconComponent className="h-8 w-8" />
        </div>
        <div className="flex-1">
          <h3 className={`text-xl font-bold ${performanceData.iconColor} mb-3`}>
            {performanceData.title}
          </h3>
          
          <p className="text-gray-700 mb-4 leading-relaxed">
            {performanceData.message}
          </p>

          {/* Additional context based on completion rate and skipping */}
          {isHighSkipping && (
            <div className="bg-orange-100 border border-orange-200 rounded-md p-3 mb-4">
              <div className="flex items-center">
                <Target className="h-4 w-4 text-orange-600 mr-2" />
                <p className="text-sm text-orange-800">
                  <strong>Note:</strong> You skipped {skippedQuestions} out of {totalQuestions} questions. 
                  While skipping is allowed, consider that attempting more questions would give you 
                  better practice and a more comprehensive assessment.
                </p>
              </div>
            </div>
          )}

          {completionRate < 50 && !isHighSkipping && (
            <div className="bg-blue-100 border border-blue-200 rounded-md p-3 mb-4">
              <div className="flex items-center">
                <AlertCircle className="h-4 w-4 text-blue-600 mr-2" />
                <p className="text-sm text-blue-800">
                  <strong>Completion Rate:</strong> You answered {answeredQuestions} out of {totalQuestions} questions ({completionRate}%). 
                  Consider spending more time on each question to provide more detailed answers.
                </p>
              </div>
            </div>
          )}

          {/* Suggestions */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Recommended Next Steps:</h4>
            <ul className="space-y-1">
              {performanceData.suggestions.map((suggestion, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start">
                  <span className="mr-2 text-blue-600">•</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

