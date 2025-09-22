'use client';

import React, { useState } from 'react';
import { AIMLAPIClient } from '../lib/aiml-api';

export default function ApiTest() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');

  const testApi = async () => {
    setIsLoading(true);
    setError('');
    setResult('');

    try {
      console.log('Testing API with timestamp:', new Date().toISOString());
      const questions = await AIMLAPIClient.generateInterviewQuestions(
        ['React', 'JavaScript'], 
        'beginner', 
        3
      );
      const questionText = questions.map((q, index) => 
        `${index + 1}. [${q.type.toUpperCase()}] ${q.question}`
      ).join('\n');
      setResult(`Success! Generated ${questions.length} unique questions:\n${questionText}`);
    } catch (err: unknown) {
      console.error('API Test Error:', err);
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown error occurred'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm border">
      <h3 className="text-lg font-semibold mb-4">API Connection Test</h3>
      
      <button
        onClick={testApi}
        disabled={isLoading}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {isLoading ? 'Testing...' : 'Test API Connection'}
      </button>

      {result && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded">
          <h4 className="font-medium text-green-800">Success!</h4>
          <pre className="text-sm text-green-700 mt-2 whitespace-pre-wrap">{result}</pre>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded">
          <h4 className="font-medium text-red-800">Error</h4>
          <p className="text-sm text-red-700 mt-2">{error}</p>
        </div>
      )}

      <div className="mt-4 text-sm text-gray-600">
        <p><strong>API Key Status:</strong> {process.env.NEXT_PUBLIC_AIML_API_KEY ? 'Loaded' : 'Not Found'}</p>
        <p><strong>Key Length:</strong> {process.env.NEXT_PUBLIC_AIML_API_KEY?.length || 0} characters</p>
        {!process.env.NEXT_PUBLIC_AIML_API_KEY && (
          <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded">
            <p className="text-yellow-800 text-sm">
              <strong>Setup Required:</strong> Create a <code>.env</code> file in the client directory with your AIML API key.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
