'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useInterview } from '../context/InterviewContext';
import Header from '../components/Header';
import ResultsCard from '../components/ResultsCard';
import QuestionResultCard from '../components/QuestionResultCard';
import PerformanceComment from '../components/PerformanceComment';
import LoadingSpinner from '../components/LoadingSpinner';
import { getDifficultyConfig } from '../lib/difficulty-config';
import { AIMLAPIClient } from '../lib/aiml-api';
import { Home, List } from 'lucide-react';

export default function ResultsPage() {
  const router = useRouter();
  const { state, resetInterview } = useInterview();
  const [showDetailedResults, setShowDetailedResults] = React.useState(false);

  // Redirect if no completed session
  useEffect(() => {
    if (!state.currentSession || state.currentSession.status !== 'completed') {
      router.push('/');
    }
  }, [state.currentSession, router]);

  const handleRestart = () => {
    resetInterview();
    router.push('/');
  };

  const testExpectedAnswerGeneration = async () => {
    if (!state.currentSession) return;
    
    const skippedQuestion = state.currentSession.questionEvaluations.find(evaluation => evaluation.isSkipped);
    if (!skippedQuestion) {
      console.log('No skipped questions found');
      return;
    }

    console.log('Testing expected answer generation for:', skippedQuestion.question);
    
    try {
      const expectedAnswer = await AIMLAPIClient.generateExpectedAnswer(
        skippedQuestion.question,
        state.currentSession.selectedTechStacks[0]?.name || 'General'
      );
      
      console.log('Generated expected answer:', expectedAnswer);
      alert('Check console for generated answer');
    } catch (error) {
      console.error('Error in test:', error);
      alert('Error generating answer - check console');
    }
  };

  const handleBackToHome = () => {
    router.push('/');
  };

  if (!state.currentSession || state.currentSession.status !== 'completed') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBackButton onBackClick={handleBackToHome} />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <LoadingSpinner message="Loading results..." size="lg" />
        </div>
      </div>
    );
  }

  const session = state.currentSession;
  const actualAnsweredQuestions = session.answers.filter(answer => !answer.isSkipped).length;
  const skippedQuestions = session.answers.filter(answer => answer.isSkipped).length;
  const totalQuestions = session.questions.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBackButton onBackClick={handleBackToHome} />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Performance Comment */}
        <PerformanceComment
          score={session.score || 0}
          answeredQuestions={actualAnsweredQuestions}
          totalQuestions={totalQuestions}
          skippedQuestions={skippedQuestions}
          difficultyLevel={getDifficultyConfig(session.difficultyLevel).name}
        />

        {/* Results Card */}
        <ResultsCard
          score={session.score || 0}
          feedback={session.feedback || 'Thank you for completing the interview.'}
          totalQuestions={totalQuestions}
          answeredQuestions={actualAnsweredQuestions}
          skippedQuestions={skippedQuestions}
          difficultyLevel={getDifficultyConfig(session.difficultyLevel).name}
          totalTimeSpent={session.totalTimeSpent}
          onRestart={handleRestart}
        />

        {/* Detailed Results Toggle */}
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowDetailedResults(!showDetailedResults)}
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <List className="h-5 w-5 mr-2" />
            {showDetailedResults ? 'Hide' : 'Show'} Detailed Question Results
          </button>
        </div>

        {/* Detailed Question Results */}
        {showDetailedResults && (
          <div className="mt-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Question-by-Question Results</h3>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-blue-800">Dynamic Question Generation</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      These questions were generated dynamically using AI based on your selected technologies and difficulty level. 
                      Each interview session creates unique, personalized questions to provide a comprehensive assessment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {session.questionEvaluations.map((evaluation, index) => {
                // Find the actual answer from the session answers
                const actualAnswer = session.answers.find(
                  answer => answer.questionId === evaluation.questionId
                )?.answer;
                
                console.log(`Question ${index + 1}:`, {
                  questionId: evaluation.questionId,
                  evaluationAnswer: evaluation.answer,
                  actualAnswer: actualAnswer,
                  isSkipped: evaluation.isSkipped
                });
                
                return (
                  <QuestionResultCard
                    key={`${evaluation.questionId}-${index}`}
                    evaluation={evaluation}
                    questionNumber={index + 1}
                    actualAnswer={actualAnswer}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Additional Information */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Interview Summary */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Interview Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Candidate:</span>
                <span className="font-medium">{session.candidateName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium">{session.candidateEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Start Time:</span>
                <span className="font-medium">
                  {session.startTime.toLocaleTimeString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">End Time:</span>
                <span className="font-medium">
                  {session.endTime?.toLocaleTimeString() || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">
                  {session.totalTimeSpent || (session.endTime 
                    ? `${Math.round((session.endTime.getTime() - session.startTime.getTime()) / 60000)} minutes`
                    : 'N/A')
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Difficulty:</span>
                <span className="font-medium">
                  {getDifficultyConfig(session.difficultyLevel).name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Questions Answered:</span>
                <span className="font-medium">
                  {actualAnsweredQuestions} of {totalQuestions}
                </span>
              </div>
              {skippedQuestions > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Questions Skipped:</span>
                  <span className="font-medium text-orange-600">
                    {skippedQuestions}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Technology Stacks */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Technologies Covered</h3>
            <div className="space-y-2">
              {session.selectedTechStacks.map((techStack) => (
                <div key={techStack.id} className="flex items-center space-x-2">
                  <span className="text-lg">{techStack.icon}</span>
                  <span className="text-gray-700">{techStack.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleRestart}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <Home className="h-5 w-5 mr-2" />
            Start New Interview
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Print Results
          </button>
          <button
            onClick={testExpectedAnswerGeneration}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
          >
            Test Expected Answer Generation
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500">
          <p className="text-sm">
            This interview was conducted using AI-powered technology. 
            Our team will review your responses and contact you within 2-3 business days.
          </p>
          <p className="text-xs mt-2">
            For questions or concerns, please contact us at{' '}
            <a href="mailto:hr@company.com" className="text-blue-600 hover:text-blue-800">
              hr@company.com
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
