export type UserRole = 'student' | 'founder';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  targetCompany: string;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  joinedDate: string;
  streak: number;
  readinessScore: number;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  required: number;
  status: 'strong' | 'moderate' | 'weak';
}

export interface RoadmapStep {
  id: string;
  week: number;
  title: string;
  description: string;
  skills: string[];
  duration: string;
  status: 'completed' | 'in-progress' | 'pending';
  resources: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  codeExample?: string;
  practiceQuestion?: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'coding';
  question: string;
  options?: string[];
  correctAnswer?: string | number;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  explanation: string;
  code?: string;
}

export interface TestResult {
  questionId: string;
  selected: string | number | null;
  isCorrect: boolean;
  timeSpent: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  avatar: string;
  targetCompany: string;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  readinessScore: number;
  streak: number;
  lastActive: string;
  coursesCompleted: number;
  avgScore: number;
  status: 'active' | 'inactive' | 'at-risk';
}

export interface CourseRecord {
  id: string;
  title: string;
  category: string;
  students: number;
  completionRate: number;
  avgRating: number;
  status: 'published' | 'draft' | 'archived';
  lastUpdated: string;
  modules: number;
}
