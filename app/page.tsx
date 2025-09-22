'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useInterview } from './context/InterviewContext';
import Header from './components/Header';
import TechStackSelector from './components/TechStackSelector';
import DifficultySelector from './components/DifficultySelector';
import LoadingSpinner from './components/LoadingSpinner';
import ApiTest from './components/ApiTest';
import { TechStack, DifficultyLevel } from './types';
import { Code2, Users, Brain, Clock, CheckCircle } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { state, startInterview, setLoading, setError } = useInterview();
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [selectedTechStacks, setSelectedTechStacks] = useState<TechStack[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | null>(null);
  const [isStarting, setIsStarting] = useState(false);

  const handleStartInterview = async () => {
    if (!candidateName.trim() || !candidateEmail.trim() || selectedTechStacks.length === 0 || !selectedDifficulty) {
      alert('Please fill in all fields, select at least one technology stack, and choose a difficulty level.');
      return;
    }

    setIsStarting(true);
    setLoading(true);
    
    try {
      startInterview(candidateName.trim(), candidateEmail.trim(), selectedTechStacks, selectedDifficulty);
      router.push('/interview');
    } catch {
      setError('Failed to start interview. Please try again.');
    } finally {
      setIsStarting(false);
      setLoading(false);
    }
  };

  if (state.isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <LoadingSpinner message="Preparing your interview..." size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-4">
              <Code2 className="h-16 w-16 text-blue-600" />
              <Users className="h-12 w-12 text-blue-500" />
              <Brain className="h-14 w-14 text-purple-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            AI-Powered Technical Interview
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Experience the future of technical interviews with our AI-powered system. 
            Get personalized questions based on your selected technology stacks and receive instant feedback.
          </p>
          
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Brain className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Generated Questions</h3>
              <p className="text-gray-600">Personalized questions based on your selected technologies</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Clock className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Flexible Timing</h3>
              <p className="text-gray-600">Take your time to think and provide thoughtful answers</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <CheckCircle className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Feedback</h3>
              <p className="text-gray-600">Get detailed feedback and suggestions for improvement</p>
            </div>
          </div>
        </div>

        {/* Interview Setup Form */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Start Your Interview
            </h2>

            {/* Candidate Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label htmlFor="candidateName" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="candidateName"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div>
                <label htmlFor="candidateEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="candidateEmail"
                  value={candidateEmail}
                  onChange={(e) => setCandidateEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your email address"
                  required
                />
              </div>
            </div>

            {/* Tech Stack Selection */}
            <TechStackSelector
              selectedTechStacks={selectedTechStacks}
              onSelectionChange={setSelectedTechStacks}
            />

            {/* Difficulty Selection */}
            <div className="mt-8">
              <DifficultySelector
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
              />
            </div>

            {/* Start Button */}
            <div className="text-center mt-8">
              <button
                onClick={handleStartInterview}
                disabled={isStarting || !candidateName.trim() || !candidateEmail.trim() || selectedTechStacks.length === 0 || !selectedDifficulty}
                className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isStarting ? (
                  <>
                    <div className="animate-spin -ml-1 mr-3 h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                    Starting Interview...
                  </>
                ) : (
                  <>
                    <Brain className="h-5 w-5 mr-2" />
                    Start AI Interview
                  </>
                )}
              </button>
            </div>

            {/* Requirements */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                * Required fields. You must select at least one technology stack and a difficulty level to proceed.
              </p>
            </div>
          </div>
        </div>

        {/* API Test Component (Remove in production) */}
        <div className="max-w-4xl mx-auto mt-8">
          <ApiTest />
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500">
          <p>Powered by AI/ML API • Secure • Confidential</p>
        </div>
      </main>
    </div>
  );
}
