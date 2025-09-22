'use client';

import React from 'react';
import { Code2, Users } from 'lucide-react';

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

export default function Header({ title = "AI Interview System", showBackButton = false, onBackClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Code2 className="h-8 w-8 text-blue-600" />
              <Users className="h-6 w-6 text-blue-500" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          </div>
          
          {showBackButton && (
            <button
              onClick={onBackClick}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              ← Back
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
