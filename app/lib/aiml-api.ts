import axios from 'axios';
import { QuestionType, InterviewSession } from '../types';

const AIML_API_BASE_URL = 'https://api.aimlapi.com/v1';
const API_KEY = process.env.NEXT_PUBLIC_AIML_API_KEY || '';

// Debug: Log API key status (remove in production)
if (typeof window !== 'undefined') {
  console.log('API Key loaded:', API_KEY ? 'Yes' : 'No');
  console.log('API Key length:', API_KEY.length);
  console.log('API Key value:', API_KEY);
  console.log('Environment variable:', process.env.NEXT_PUBLIC_AIML_API_KEY);
}

const client = axios.create({
  baseURL: AIML_API_BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  },
});

export interface AIMLRequest {
  model: string;
  messages: Array<{
    role: 'system' | 'user' | 'assistant';
    content: string;
  }>;
  max_tokens?: number;
  temperature?: number;
}

export interface AIMLResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export interface GeneratedQuestion {
  question: string;
  type: QuestionType;
}

export class AIMLAPIClient {
  static validateApiKey(): void {
    if (!API_KEY || API_KEY.trim() === '' || API_KEY === 'your_aiml_api_key_here') {
      throw new Error('AIML API key is not configured. Please set NEXT_PUBLIC_AIML_API_KEY in your .env file.');
    }
  }

  static classifyQuestionType(question: string): QuestionType {
    const lowerQuestion = question.toLowerCase();
    
    // Code questions - asking to write, debug, or explain code
    if (lowerQuestion.includes('write') || 
        lowerQuestion.includes('implement') || 
        lowerQuestion.includes('code') || 
        lowerQuestion.includes('function') || 
        lowerQuestion.includes('algorithm') || 
        lowerQuestion.includes('debug') || 
        lowerQuestion.includes('optimize') ||
        lowerQuestion.includes('what\'s wrong') ||
        lowerQuestion.includes('fix this')) {
      return 'code';
    }
    
    // Scenario questions - real-world problem solving
    if (lowerQuestion.includes('how would you') || 
        lowerQuestion.includes('design a') || 
        lowerQuestion.includes('what would you do') || 
        lowerQuestion.includes('explain your approach') || 
        lowerQuestion.includes('handle') || 
        lowerQuestion.includes('scenario') ||
        lowerQuestion.includes('situation') ||
        lowerQuestion.includes('if you had to')) {
      return 'scenario';
    }
    
    // Core principle questions - fundamental concepts
    if (lowerQuestion.includes('explain the difference') || 
        lowerQuestion.includes('benefits of') || 
        lowerQuestion.includes('how does') || 
        lowerQuestion.includes('trade-offs') || 
        lowerQuestion.includes('advantages') || 
        lowerQuestion.includes('disadvantages') ||
        lowerQuestion.includes('why use') ||
        lowerQuestion.includes('when to use')) {
      return 'principle';
    }
    
    // Default to conceptual for other questions
    return 'conceptual';
  }

  static async generateInterviewQuestions(techStacks: string[], difficultyLevel: string, questionCount: number, roleTypes?: string[]): Promise<GeneratedQuestion[]> {
    const difficultyPrompts = {
      beginner: 'entry-level, fundamental concepts, basic syntax and simple implementations',
      intermediate: 'mid-level concepts, practical applications, common patterns and best practices',
      advanced: 'complex scenarios, architecture decisions, performance optimization, and senior-level problem solving',
      expert: 'expert-level challenges, system design, advanced algorithms, and leadership/mentoring scenarios'
    };

    const timestamp = new Date().toISOString();
    
    // Determine role context
    const roleContext = roleTypes && roleTypes.length > 0 
      ? `for ${roleTypes.join(', ')} roles in an IT company`
      : 'for software house positions';
    
    const prompt = `Generate ${questionCount} UNIQUE and DIVERSE interview questions for a ${difficultyLevel} level ${roleContext} covering these technologies/skills: ${techStacks.join(', ')}. 
    
    Current timestamp: ${timestamp}
    
    Focus on: ${difficultyPrompts[difficultyLevel as keyof typeof difficultyPrompts]}
    
    CRITICAL REQUIREMENTS:
    - Make each question COMPLETELY UNIQUE and DIFFERENT from typical interview questions
    - Use RANDOM, CREATIVE scenarios and examples
    - Vary the question formats and approaches
    - Include specific, real-world contexts and edge cases
    - Make questions feel fresh and unpredictable
    - Consider current industry trends and modern practices
    
    IMPORTANT: Create a MIX of different question types based on the role:
    
    ${roleTypes?.includes('business') || roleTypes?.includes('management') || roleTypes?.includes('sales') || roleTypes?.includes('hr') ? `
    For Business/Management/Sales/HR roles, focus on:
    1. SCENARIO QUESTIONS (40%): Real-world business situations
       - "How would you handle a difficult client situation?"
       - "Describe your approach to managing a project with tight deadlines"
       - "How would you resolve a team conflict?"
       - "What strategies would you use to increase sales?"
    
    2. BEHAVIORAL QUESTIONS (30%): Past experiences and soft skills
       - "Tell me about a time when you..."
       - "How do you handle stress and pressure?"
       - "Describe your leadership style"
       - "How do you motivate your team?"
    
    3. KNOWLEDGE QUESTIONS (20%): Industry knowledge and best practices
       - "What are the key principles of..."
       - "How do you measure success in..."
       - "What trends do you see in..."
       - "Explain the importance of..."
    
    4. PROBLEM-SOLVING QUESTIONS (10%): Analytical thinking
       - "How would you approach..."
       - "What factors would you consider when..."
       - "How do you prioritize..."
    ` : `
    For Technical roles, focus on:
    1. CODE QUESTIONS (30%): Ask candidates to write, debug, or explain code
       - "Write a function that..."
       - "What's wrong with this code?"
       - "How would you optimize this algorithm?"
       - "Implement a data structure..."
    
    2. SCENARIO QUESTIONS (35%): Real-world problem-solving situations
       - "How would you handle..."
       - "Design a system for..."
       - "What would you do if..."
       - "Explain your approach to..."
    
    3. CORE PRINCIPLE QUESTIONS (25%): Fundamental concepts and best practices
       - "Explain the difference between..."
       - "What are the benefits of..."
       - "How does X work internally?"
       - "What are the trade-offs of..."
    
    4. CONCEPTUAL QUESTIONS (10%): Theoretical understanding
       - "Define..."
       - "What is the purpose of..."
       - "Explain the concept of..."
    `}
    
    Make questions practical, relevant to real-world scenarios, and progressively challenging.
    Use creative, unexpected examples and scenarios to make each question unique.
    Return only the questions, one per line, without numbering or type labels.`;

    try {
      // Validate API key before making request
      this.validateApiKey();
      
      console.log('Making API request with key:', API_KEY ? 'Present' : 'Missing');
      console.log('Request URL:', `${AIML_API_BASE_URL}/chat/completions`);
      
      const response = await client.post<AIMLResponse>('/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert technical interviewer for a software house. Generate ${difficultyLevel} level interview questions that are practical and relevant.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1200,
        temperature: 0.7
      });

      const questions = response.data.choices[0].message.content
        .split('\n')
        .filter(q => q.trim().length > 0)
        .map(q => q.trim())
        .map(question => ({
          question,
          type: this.classifyQuestionType(question)
        }));

      return questions;
    } catch (error: unknown) {
      console.error('Error generating interview questions:', error);
      
      // Handle axios errors specifically
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: unknown; status?: number; headers?: unknown } };
        console.error('Error response:', axiosError.response?.data);
        console.error('Error status:', axiosError.response?.status);
        console.error('Error headers:', axiosError.response?.headers);
        
        // Handle specific error cases
        if (axiosError.response?.status === 403) {
          const errorData = axiosError.response?.data as { message?: string } | undefined;
          const errorMessage = errorData?.message || '';
          if (errorMessage.includes('verification')) {
            throw new Error('AIML API account verification required. Please visit https://aimlapi.com/billing/verification to complete verification and access the gpt-4o-mini model.');
          } else if (errorMessage.includes('API key')) {
            throw new Error('Invalid or missing API key. Please check your NEXT_PUBLIC_AIML_API_KEY in the .env file.');
          } else {
            throw new Error('Access forbidden. Please check your API key and account status.');
          }
        } else if (axiosError.response?.status === 401) {
          throw new Error('Unauthorized. Please check your API key is correct.');
        } else if (axiosError.response?.status === 429) {
          throw new Error('Rate limit exceeded. Please try again later.');
        } else {
          const errorData = axiosError.response?.data as { error?: { message?: string } } | undefined;
          throw new Error(`Failed to generate interview questions: ${errorData?.error?.message || 'Unknown error'}`);
        }
      } else {
        throw new Error('Failed to generate interview questions: Unknown error occurred');
      }
    }
  }

  static async evaluateAnswer(question: string, answer: string, techStack: string): Promise<{
    score: number;
    feedback: string;
    suggestions: string[];
    expectedAnswer: string;
  }> {
    const prompt = `Evaluate this interview answer for a ${techStack} position:

Question: ${question}
Answer: ${answer}

Provide:
1. A score from 0-100
2. Detailed feedback on the answer
3. 3 specific suggestions for improvement
4. A comprehensive expected/correct answer that demonstrates best practices

Format your response as JSON with keys: score, feedback, suggestions, expectedAnswer.`;

    try {
      // Validate API key before making request
      this.validateApiKey();
      
      const response = await client.post<AIMLResponse>('/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert technical interviewer. Evaluate answers professionally and provide constructive feedback.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.3
      });

      const content = response.data.choices[0].message.content;
      
      try {
        const parsed = JSON.parse(content);
        return {
          score: parsed.score || 0,
          feedback: parsed.feedback || 'No feedback available',
          suggestions: parsed.suggestions || [],
          expectedAnswer: parsed.expectedAnswer || 'A comprehensive answer demonstrating best practices and practical knowledge.'
        };
      } catch {
        // Fallback if JSON parsing fails
        return {
          score: 75,
          feedback: content,
          suggestions: ['Review the question requirements', 'Provide more specific examples', 'Explain your thought process'],
          expectedAnswer: 'A comprehensive answer demonstrating best practices and practical knowledge.'
        };
      }
    } catch (error) {
      console.error('Error evaluating answer:', error);
      throw new Error('Failed to evaluate answer');
    }
  }

  static async generateExpectedAnswer(question: string, techStack: string): Promise<string> {
    console.log('AIML API: Generating expected answer for question:', question.substring(0, 100) + '...');
    console.log('AIML API: Technology:', techStack);
    
    const prompt = `Generate a comprehensive expected/correct answer for this technical interview question:

Question: ${question}
Technology: ${techStack}

Provide a detailed, well-structured answer that demonstrates:
1. Deep understanding of the concept
2. Practical examples and use cases
3. Best practices and industry standards
4. Clear explanations and reasoning
5. Real-world applications

Make the answer educational and comprehensive, suitable for learning purposes.`;

    try {
      // Validate API key before making request
      this.validateApiKey();
      
      console.log('AIML API: Making request to generate expected answer...');
      
      const response = await client.post<AIMLResponse>('/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert technical interviewer providing comprehensive, educational answers that demonstrate best practices and deep understanding.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.3
      });

      console.log('AIML API: Received response for expected answer');
      const result = response.data.choices[0].message.content;
      console.log('AIML API: Generated expected answer length:', result.length);
      
      return result;
    } catch (error) {
      console.error('AIML API: Error generating expected answer:', error);
      return 'This question requires a comprehensive understanding of the topic. A good answer would demonstrate practical knowledge, provide specific examples, and show clear reasoning. Consider reviewing the relevant concepts and best practices for this technology.';
    }
  }

  static async generateOverallFeedback(session: InterviewSession): Promise<string> {
    const prompt = `Provide overall interview feedback for a candidate who answered questions about: ${session.selectedTechStacks.map((ts) => ts.name).join(', ')}.

Total questions: ${session.questions.length}
Average score: ${session.score || 0}

Provide constructive feedback focusing on technical skills, communication, and areas for improvement.`;

    try {
      // Validate API key before making request
      this.validateApiKey();
      
      const response = await client.post<AIMLResponse>('/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert technical interviewer providing comprehensive feedback.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 600,
        temperature: 0.5
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('Error generating overall feedback:', error);
      return 'Thank you for completing the interview. We will review your responses and get back to you soon.';
    }
  }
}
