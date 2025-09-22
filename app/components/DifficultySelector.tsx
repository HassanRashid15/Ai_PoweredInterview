'use client';

import React from 'react';
import { DifficultyLevel } from '../types';
import { DIFFICULTY_CONFIGS, getDifficultyColor } from '../lib/difficulty-config';
import { Clock, Users } from 'lucide-react';

interface DifficultySelectorProps {
  selectedDifficulty: DifficultyLevel | null;
  onDifficultyChange: (difficulty: DifficultyLevel) => void;
}

export default function DifficultySelector({ selectedDifficulty, onDifficultyChange }: DifficultySelectorProps) {
  const difficulties: DifficultyLevel[] = ['beginner', 'intermediate', 'advanced', 'expert'];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Select Difficulty Level</h3>
        <p className="text-sm text-gray-600 mb-6">
          Choose the difficulty level that best matches your experience. This will determine the complexity of questions and time allocated.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {difficulties.map((level) => {
          const config = DIFFICULTY_CONFIGS[level];
          const isSelected = selectedDifficulty === level;
          const colorClasses = getDifficultyColor(level);
          
          return (
            <div
              key={level}
              onClick={() => onDifficultyChange(level)}
              className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? `${colorClasses} shadow-lg scale-105`
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{config.icon}</div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {config.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    {config.description}
                  </p>
                  
                  {/* Stats */}
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-500">
                      {/* <Target className="h-4 w-4 mr-2" /> */}
                      {/* <span className="font-medium">{config.questionCount} questions</span> */}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{config.timePerQuestion} minutes per question</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-2" />
                      <span>Total: {config.timePerQuestion * config.questionCount} minutes</span>
                    </div>
                  </div>
                </div>
                
                {isSelected && (
                  <div className="flex-shrink-0">
                    <div className="w-6 h-6 bg-current rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Difficulty Summary */}
      {selectedDifficulty && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900 mb-2">
            Selected: {DIFFICULTY_CONFIGS[selectedDifficulty].name}
          </h4>
          <div className="text-sm text-gray-600">
            <p>• {DIFFICULTY_CONFIGS[selectedDifficulty].questionCount} questions</p>
            <p>• {DIFFICULTY_CONFIGS[selectedDifficulty].timePerQuestion} minutes per question</p>
            <p>• Total interview time: {DIFFICULTY_CONFIGS[selectedDifficulty].timePerQuestion * DIFFICULTY_CONFIGS[selectedDifficulty].questionCount} minutes</p>
          </div>
        </div>
      )}
    </div>
  );
}
