'use client';

import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

interface TimerProps {
  timeLimit: number; // in minutes
  onTimeUp: () => void;
  isActive: boolean;
  onPause?: () => void;
  onResume?: () => void;
}

export default function Timer({ timeLimit, onTimeUp, isActive, onPause, onResume }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(timeLimit * 60); // convert to seconds
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isActive || isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, isPaused, onTimeUp]);

  useEffect(() => {
    setTimeLeft(timeLimit * 60);
  }, [timeLimit]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = (): number => {
    const totalSeconds = timeLimit * 60;
    return ((totalSeconds - timeLeft) / totalSeconds) * 100;
  };

  const getTimerColor = (): string => {
    const percentage = getProgressPercentage();
    if (percentage >= 90) return 'text-red-600 bg-red-100 border-red-300';
    if (percentage >= 75) return 'text-orange-600 bg-orange-100 border-orange-300';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-100 border-yellow-300';
    return 'text-green-600 bg-green-100 border-green-300';
  };

  const handlePauseResume = () => {
    if (isPaused) {
      setIsPaused(false);
      onResume?.();
    } else {
      setIsPaused(true);
      onPause?.();
    }
  };

  if (!isActive) {
    return null;
  }

  return (
    <div className={`p-4 rounded-lg border-2 ${getTimerColor()} transition-colors duration-300`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Clock className="h-5 w-5" />
          <span className="font-mono text-lg font-semibold">
            {formatTime(timeLeft)}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          {timeLeft <= 60 && (
            <AlertTriangle className="h-4 w-4 text-red-500 animate-pulse" />
          )}
          <button
            onClick={handlePauseResume}
            className="text-sm px-2 py-1 rounded border border-current hover:bg-current hover:text-white transition-colors"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-1000 ${
            getProgressPercentage() >= 90 
              ? 'bg-red-500' 
              : getProgressPercentage() >= 75 
              ? 'bg-orange-500' 
              : getProgressPercentage() >= 50 
              ? 'bg-yellow-500' 
              : 'bg-green-500'
          }`}
          style={{ width: `${getProgressPercentage()}%` }}
        ></div>
      </div>
      
      {/* Time Warning */}
      {timeLeft <= 60 && timeLeft > 0 && (
        <div className="mt-2 text-xs text-red-600 font-medium">
          ⚠️ Less than 1 minute remaining!
        </div>
      )}
      
      {timeLeft === 0 && (
        <div className="mt-2 text-xs text-red-600 font-bold">
          ⏰ Time&apos;s up! Your answer will be submitted automatically.
        </div>
      )}
    </div>
  );
}
