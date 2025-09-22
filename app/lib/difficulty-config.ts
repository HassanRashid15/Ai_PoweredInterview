import { DifficultyConfig, DifficultyLevel } from '../types';

export const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  beginner: {
    level: 'beginner',
    name: 'Beginner',
    description: 'Entry-level questions for junior developers',
    timePerQuestion: 5, // 5 minutes per question
    questionCount: 8, 
    color: 'green',
    icon: '🌱'
  },
  intermediate: {
    level: 'intermediate',
    name: 'Intermediate',
    description: 'Mid-level questions for developers with 2-4 years experience',
    timePerQuestion: 7, // 7 minutes per question
    questionCount: 10, // Increased from 4 to 10
    color: 'blue',
    icon: '🚀'
  },
  advanced: {
    level: 'advanced',
    name: 'Advanced',
    description: 'Senior-level questions for experienced developers',
    timePerQuestion: 10, // 10 minutes per question
    questionCount: 12, // Increased from 5 to 12
    color: 'purple',
    icon: '⚡'
  },
  expert: {
    level: 'expert',
    name: 'Expert',
    description: 'Expert-level questions for senior/lead developers',
    timePerQuestion: 15, // 15 minutes per question
    questionCount: 15, // Increased from 6 to 15
    color: 'red',
    icon: '🔥'
  }
};

export const getDifficultyConfig = (level: DifficultyLevel): DifficultyConfig => {
  return DIFFICULTY_CONFIGS[level];
};

export const getTotalInterviewTime = (level: DifficultyLevel): number => {
  const config = getDifficultyConfig(level);
  return config.timePerQuestion * config.questionCount;
};

export const getDifficultyColor = (level: DifficultyLevel): string => {
  const config = getDifficultyConfig(level);
  const colorMap = {
    green: 'text-green-600 bg-green-100 border-green-200',
    blue: 'text-blue-600 bg-blue-100 border-blue-200',
    purple: 'text-purple-600 bg-purple-100 border-purple-200',
    red: 'text-red-600 bg-red-100 border-red-200'
  };
  return colorMap[config.color as keyof typeof colorMap];
};
