'use client';

import React, { useState } from 'react';
import { TechStack } from '../types';
import { getTechStacksByRoleCategory, getRoleCategories } from '../lib/tech-stacks';

interface TechStackSelectorProps {
  selectedTechStacks: TechStack[];
  onSelectionChange: (techStacks: TechStack[]) => void;
}

export default function TechStackSelector({ selectedTechStacks, onSelectionChange }: TechStackSelectorProps) {
  const [selectedRoleType, setSelectedRoleType] = useState<string>('technical');
  const [selectedRoleCategory, setSelectedRoleCategory] = useState<string>('software-development');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('Frontend Developer');
  
  const roleCategories = getRoleCategories(selectedRoleType);

  const handleTechStackToggle = (techStack: TechStack) => {
    const isSelected = selectedTechStacks.some(ts => ts.id === techStack.id);
    
    if (isSelected) {
      onSelectionChange(selectedTechStacks.filter(ts => ts.id !== techStack.id));
    } else {
      onSelectionChange([...selectedTechStacks, techStack]);
    }
  };


  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Select Skills & Technologies</h3>
        <p className="text-sm text-gray-600 mb-4">
          Choose the skills and technologies you&apos;d like to be interviewed on. You can select multiple items across different categories.
        </p>
        
        {/* Role Type Descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="text-sm font-medium text-blue-900 mb-2 flex items-center">
              <span className="mr-2">💻</span>
              Technical Roles
            </h4>
            <p className="text-xs text-blue-700">
              Software developers, engineers, DevOps specialists, and technical architects. 
              Questions focus on coding, system design, and technical problem-solving.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h4 className="text-sm font-medium text-green-900 mb-2 flex items-center">
              <span className="mr-2">💼</span>
              Non-Technical Roles
            </h4>
            <p className="text-xs text-green-700">
              HR, Project Managers, Sales, Business Development, and IT Support. 
              Questions focus on soft skills, business scenarios, and management practices.
            </p>
          </div>
        </div>
      </div>

      {/* Role Type Selection */}
      <div className="mb-6">
        <h4 className="text-md font-medium text-gray-900 mb-3">Select Role Type:</h4>
        <div className="flex gap-4">
          <button
            onClick={() => {
              setSelectedRoleType('technical');
              setSelectedRoleCategory('software-development');
              setSelectedSubcategory('Frontend Developer');
            }}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
              selectedRoleType === 'technical'
                ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
            }`}
          >
            <span className="mr-2">💻</span>
            Technical Roles
          </button>
          <button
            onClick={() => {
              setSelectedRoleType('non-technical');
              setSelectedRoleCategory('management-operations');
              setSelectedSubcategory('Project Manager');
            }}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
              selectedRoleType === 'non-technical'
                ? 'bg-green-100 text-green-700 border-2 border-green-300'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
            }`}
          >
            <span className="mr-2">💼</span>
            Non-Technical Roles
          </button>
        </div>
      </div>

      {/* Role Category Selection */}
      <div className="mb-6">
        <h4 className="text-md font-medium text-gray-900 mb-3">
          {selectedRoleType === 'technical' ? 'Technical Role Categories:' : 'Non-Technical Role Categories:'}
        </h4>
        <div className="flex flex-wrap gap-2">
          {roleCategories.map((roleCategory) => (
            <button
              key={roleCategory.id}
              onClick={() => {
                setSelectedRoleCategory(roleCategory.id);
                // Set first available subcategory for this role category
                const firstSubcategory = getTechStacksByRoleCategory(roleCategory.id)[0]?.subcategory;
                if (firstSubcategory) setSelectedSubcategory(firstSubcategory);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedRoleCategory === roleCategory.id
                  ? selectedRoleType === 'technical'
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                    : 'bg-green-100 text-green-700 border-2 border-green-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
              }`}
            >
              <span className="mr-2">{roleCategory.icon}</span>
              {roleCategory.name}
            </button>
          ))}
        </div>
      </div>

      {/* Subcategory Selection */}
      <div className="mb-6">
        <h4 className="text-md font-medium text-gray-900 mb-3">Select Specific Role:</h4>
        <div className="flex flex-wrap gap-2">
          {getTechStacksByRoleCategory(selectedRoleCategory)
            .map(stack => stack.subcategory)
            .filter((subcategory, index, array) => array.indexOf(subcategory) === index)
            .map((subcategory) => (
            <button
              key={subcategory}
              onClick={() => setSelectedSubcategory(subcategory!)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedSubcategory === subcategory
                  ? selectedRoleType === 'technical'
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                    : 'bg-green-100 text-green-700 border-2 border-green-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
              }`}
            >
              {subcategory}
            </button>
          ))}
        </div>
      </div>

      {/* Tech Stack Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {getTechStacksByRoleCategory(selectedRoleCategory)
          .filter(stack => stack.subcategory === selectedSubcategory)
          .map((techStack) => {
          const isSelected = selectedTechStacks.some(ts => ts.id === techStack.id);
          
          return (
            <div
              key={techStack.id}
              onClick={() => handleTechStackToggle(techStack)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start space-x-3">
                <span className="text-2xl">{techStack.icon}</span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {techStack.name}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {techStack.description}
                  </p>
                </div>
                {isSelected && (
                  <div className="flex-shrink-0">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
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

      {/* Selected Tech Stacks Summary */}
      {selectedTechStacks.length > 0 && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900 mb-2">
            Selected Skills & Technologies ({selectedTechStacks.length})
          </h4>
          
          {/* Group by role type */}
          {['technical', 'business', 'management', 'support'].map(roleType => {
            const stacksForRole = selectedTechStacks.filter(ts => ts.roleType === roleType);
            if (stacksForRole.length === 0) return null;
            
            const roleTypeColors = {
              technical: 'bg-blue-100 text-blue-800',
              business: 'bg-green-100 text-green-800',
              management: 'bg-purple-100 text-purple-800',
              support: 'bg-orange-100 text-orange-800'
            };
            
            return (
              <div key={roleType} className="mb-3">
                <h5 className="text-xs font-medium text-gray-700 mb-2 capitalize">
                  {roleType} Skills ({stacksForRole.length}):
                </h5>
                <div className="flex flex-wrap gap-2">
                  {stacksForRole.map((techStack) => (
                    <span
                      key={techStack.id}
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${roleTypeColors[roleType as keyof typeof roleTypeColors]}`}
                    >
                      <span className="mr-1">{techStack.icon}</span>
                      {techStack.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
