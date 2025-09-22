'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useInterview } from '../context/InterviewContext';
import Header from '../components/Header';
import QuestionCard from '../components/QuestionCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { AIMLAPIClient } from '../lib/aiml-api';
import { InterviewQuestion } from '../types';
import { getDifficultyConfig } from '../lib/difficulty-config';
import { CheckCircle } from 'lucide-react';

export default function InterviewPage() {
  const router = useRouter();
  const { state, setQuestions, addAnswer, skipQuestion, addQuestionEvaluation, setLoading, setError, completeInterview } = useInterview();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [isSubmittingAnswer, setIsSubmittingAnswer] = useState(false);

  const generateQuestions = useCallback(async () => {
    if (!state.currentSession) return;

    setIsGeneratingQuestions(true);
    setLoading(true);

    try {
      const techStackNames = state.currentSession.selectedTechStacks.map(ts => ts.name);
      const difficultyConfig = getDifficultyConfig(state.currentSession.difficultyLevel);
      
      // Get unique role types from selected tech stacks
      const roleTypes = Array.from(new Set(
        state.currentSession.selectedTechStacks
          .map(ts => ts.roleType)
          .filter(Boolean)
      ));

      const questionTexts = await AIMLAPIClient.generateInterviewQuestions(
        techStackNames, 
        state.currentSession.difficultyLevel, 
        difficultyConfig.questionCount,
        roleTypes
      );
      
      const questions: InterviewQuestion[] = questionTexts.map((q, index) => ({
        id: `q-${index + 1}`,
        question: q.question,
        type: q.type,
        category: state.currentSession!.selectedTechStacks[0]?.name || 'General',
        difficulty: index < Math.ceil(difficultyConfig.questionCount / 3) ? 'easy' : 
                   index < Math.ceil(difficultyConfig.questionCount * 2 / 3) ? 'medium' : 'hard',
        timeLimit: difficultyConfig.timePerQuestion
      }));

      setQuestions(questions);
    } catch (error) {
      console.error('Error generating questions:', error);
      setError('Failed to generate interview questions. Please try again.');
    } finally {
      setIsGeneratingQuestions(false);
      setLoading(false);
    }
  }, [state.currentSession, setQuestions, setError, setLoading]);

  // Generate questions when component mounts
  useEffect(() => {
    if (state.currentSession && state.currentSession.questions.length === 0) {
      generateQuestions();
    }
  }, [state.currentSession, generateQuestions]);

  // Redirect if no session
  useEffect(() => {
    if (!state.currentSession) {
      router.push('/');
    }
  }, [state.currentSession, router]);

  const handleAnswerSubmit = async (answer: string) => {
    if (!state.currentSession || !state.currentSession.questions[currentQuestionIndex]) return;

    setIsSubmittingAnswer(true);
    const currentQuestion = state.currentSession.questions[currentQuestionIndex];
    const startTime = new Date();

    try {
      // Add answer to context
      addAnswer(currentQuestion.id, answer);

      // Evaluate answer with AI
      const evaluation = await AIMLAPIClient.evaluateAnswer(
        currentQuestion.question,
        answer,
        state.currentSession.selectedTechStacks[0]?.name || 'General'
      );

      // Calculate time spent on this question
      const timeSpent = Math.round((new Date().getTime() - startTime.getTime()) / 60000);

      // Create detailed question evaluation
      const questionEvaluation = {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        answer: answer,
        score: evaluation.score,
        feedback: evaluation.feedback,
        suggestions: evaluation.suggestions,
        timeSpent: timeSpent,
        isSkipped: false,
        questionType: currentQuestion.type,
        difficulty: currentQuestion.difficulty,
        expectedAnswer: evaluation.expectedAnswer
      };

      // Add evaluation to context
      addQuestionEvaluation(questionEvaluation);

      // Move to next question or complete interview
      moveToNextQuestion();
    } catch (error) {
      console.error('Error evaluating answer:', error);
      setError('Failed to evaluate your answer. Please try again.');
    } finally {
      setIsSubmittingAnswer(false);
    }
  };

  const handleSkipQuestion = () => {
    if (!state.currentSession || !state.currentSession.questions[currentQuestionIndex]) return;

    const currentQuestion = state.currentSession.questions[currentQuestionIndex];
    
    console.log('Skipping question:', {
      questionId: currentQuestion.id,
      currentIndex: currentQuestionIndex,
      totalQuestions: state.currentSession.questions.length,
      isLastQuestion: currentQuestionIndex === state.currentSession.questions.length - 1
    });
    
    // Skip the question immediately
    skipQuestion(currentQuestion.id);

    // Create evaluation for skipped question with placeholder expected answer
    const questionEvaluation = {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      answer: 'Question skipped',
      score: 0,
      feedback: 'This question was skipped by the candidate.',
      suggestions: [
        'Review the question topic to improve understanding',
        'Practice similar problems to build confidence',
        'Consider seeking help or resources for this area'
      ],
      timeSpent: 0,
      isSkipped: true,
      questionType: currentQuestion.type,
      difficulty: currentQuestion.difficulty,
      expectedAnswer: 'Generating expected answer...'
    };

    // Add evaluation to context immediately
    addQuestionEvaluation(questionEvaluation);

    // Generate proper expected answer in the background
    generateExpectedAnswerForSkippedQuestion(currentQuestion);
    
    // Check if this is the last question
    if (currentQuestionIndex === state.currentSession.questions.length - 1) {
      console.log('Skipping last question - completing interview');
      // If this is the last question, complete the interview immediately
      setTimeout(() => {
        completeInterviewAndRedirect();
      }, 100); // Small delay to ensure state updates
    } else {
      // Move to next question immediately
      moveToNextQuestion();
    }
  };

  const generateExpectedAnswerForSkippedQuestion = async (question: InterviewQuestion) => {
    console.log('Starting to generate expected answer for question:', question.id);
    
    try {
      const expectedAnswer = await AIMLAPIClient.generateExpectedAnswer(
        question.question,
        state.currentSession?.selectedTechStacks[0]?.name || 'General'
      );

      console.log('Generated expected answer:', expectedAnswer);

      // Update the evaluation with the real expected answer
      const updatedEvaluation = {
        questionId: question.id,
        question: question.question,
        answer: 'Question skipped',
        score: 0,
        feedback: 'This question was skipped by the candidate.',
        suggestions: [
          'Review the question topic to improve understanding',
          'Practice similar problems to build confidence',
          'Consider seeking help or resources for this area'
        ],
        timeSpent: 0,
        isSkipped: true,
        questionType: question.type,
        difficulty: question.difficulty,
        expectedAnswer: expectedAnswer
      };

      console.log('Updating evaluation with real expected answer:', updatedEvaluation);
      
      // Update the evaluation in context
      addQuestionEvaluation(updatedEvaluation);
      
      console.log('Successfully updated evaluation for question:', question.id);
    } catch (error) {
      console.error('Error generating expected answer for skipped question:', error);
      
      // Fallback to a more specific expected answer
      const fallbackEvaluation = {
        questionId: question.id,
        question: question.question,
        answer: 'Question skipped',
        score: 0,
        feedback: 'This question was skipped by the candidate.',
        suggestions: [
          'Review the question topic to improve understanding',
          'Practice similar problems to build confidence',
          'Consider seeking help or resources for this area'
        ],
        timeSpent: 0,
        isSkipped: true,
        questionType: question.type,
        difficulty: question.difficulty,
        expectedAnswer: `This ${question.type || 'technical'} question about ${state.currentSession?.selectedTechStacks[0]?.name || 'the technology'} requires a comprehensive understanding of the topic. A good answer would demonstrate practical knowledge, provide specific examples, and show clear reasoning. Consider reviewing the relevant concepts and best practices for this area.`
      };

      console.log('Using fallback evaluation:', fallbackEvaluation);
      
      // Update with fallback
      addQuestionEvaluation(fallbackEvaluation);
    }
  };

  const moveToNextQuestion = () => {
    if (!state.currentSession) return;

    // Check if there are any unanswered questions (including skipped ones)
    const totalQuestions = state.currentSession.questions.length;
    const answeredQuestions = state.currentSession.answers.length;
    
    console.log('moveToNextQuestion:', {
      currentIndex: currentQuestionIndex,
      totalQuestions,
      answeredQuestions,
      shouldComplete: answeredQuestions >= totalQuestions
    });
    
    if (answeredQuestions < totalQuestions) {
      // Move to next unanswered question
      setCurrentQuestionIndex(answeredQuestions);
      } else {
      // All questions answered or skipped, complete interview
      console.log('Completing interview - all questions processed');
      completeInterviewAndRedirect();
    }
  };

  const completeInterviewAndRedirect = async () => {
    if (!state.currentSession) return;

    try {
        // Calculate overall score and complete interview
        const totalScore = state.currentSession.answers.reduce((sum, answer) => {
          // Simple scoring - in a real app, you'd store individual scores
        return sum + (answer.isSkipped ? 0 : 75); // Placeholder score, 0 for skipped
        }, 0);
        const averageScore = Math.round(totalScore / state.currentSession.questions.length);

        const overallFeedback = await AIMLAPIClient.generateOverallFeedback(state.currentSession);
        const totalTimeSpent = Math.round((new Date().getTime() - state.currentSession.startTime.getTime()) / 60000);
        completeInterview(averageScore, overallFeedback, totalTimeSpent);
        router.push('/results');
    } catch (error) {
      console.error('Error completing interview:', error);
      setError('Failed to complete interview. Please try again.');
    }
  };

  const handleBackClick = () => {
    router.push('/');
  };

  if (!state.currentSession) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBackButton onBackClick={handleBackClick} />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <LoadingSpinner message="Loading interview..." size="lg" />
        </div>
      </div>
    );
  }

  if (isGeneratingQuestions) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBackButton onBackClick={handleBackClick} />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <LoadingSpinner message="Generating personalized questions..." size="lg" />
        </div>
      </div>
    );
  }

  if (state.currentSession.questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBackButton onBackClick={handleBackClick} />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <p className="text-gray-600 mb-4">No questions available. Please try again.</p>
            <button
              onClick={generateQuestions}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Generate Questions
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = state.currentSession.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / state.currentSession.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBackButton onBackClick={handleBackClick} />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-medium text-gray-900">
              {state.currentSession.candidateName}&apos;s Interview
            </h2>
            <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} of {state.currentSession.questions.length}
            </span>
              {state.currentSession.skippedQuestions.length > 0 && (
                <span className="text-sm text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                  {state.currentSession.skippedQuestions.length} skipped
                </span>
              )}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Interview Info */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Technologies:</h3>
            <div className="flex flex-wrap gap-2">
              {state.currentSession.selectedTechStacks.map((techStack) => (
                <span
                  key={techStack.id}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                >
                  <span className="mr-1">{techStack.icon}</span>
                  {techStack.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Difficulty Level:</h3>
            <div className="flex items-center space-x-2">
              <span className="text-lg">{getDifficultyConfig(state.currentSession.difficultyLevel).icon}</span>
              <span className="font-medium text-gray-900">
                {getDifficultyConfig(state.currentSession.difficultyLevel).name}
              </span>
              <span className="text-sm text-gray-500">
                ({getDifficultyConfig(state.currentSession.difficultyLevel).timePerQuestion} min/question)
              </span>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={state.currentSession.questions.length}
          onAnswerSubmit={handleAnswerSubmit}
          onSkipQuestion={handleSkipQuestion}
          isLoading={isSubmittingAnswer}
          canSkip={true}
        />

        {/* Error Display */}
        {state.error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-800">{state.error}</p>
          </div>
        )}

        {/* Interview Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-blue-900 mb-3 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2" />
            Interview Tips
          </h3>
          <ul className="text-blue-800 space-y-2 text-sm">
            <li>• Take your time to think through each question thoroughly</li>
            <li>• Provide specific examples from your experience when possible</li>
            <li>• Explain your thought process and reasoning</li>
            <li>• Don&apos;t worry if you don&apos;t know everything - focus on what you do know</li>
            <li>• Be honest about your experience level with each technology</li>
            <li>• You can skip questions you&apos;re unsure about - they won&apos;t count against your score</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
