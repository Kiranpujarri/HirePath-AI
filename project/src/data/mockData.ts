import { User, UserRole, Skill, RoadmapStep, Message, Question, StudentRecord, CourseRecord } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
  role: 'student',
  targetCompany: 'Google',
  skillLevel: 'intermediate',
  joinedDate: '2024-01-15',
  streak: 12,
  readinessScore: 67,
};

export const mockFounderUser: User = {
  id: '2',
  name: 'Sarah Mitchell',
  email: 'sarah@hirepath.io',
  avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
  role: 'founder',
  targetCompany: '',
  skillLevel: 'advanced',
  joinedDate: '2023-06-01',
  streak: 0,
  readinessScore: 0,
};

export const mockSkills: Skill[] = [
  { id: '1', name: 'React.js', category: 'Frontend', proficiency: 75, required: 90, status: 'moderate' },
  { id: '2', name: 'TypeScript', category: 'Language', proficiency: 60, required: 85, status: 'moderate' },
  { id: '3', name: 'Node.js', category: 'Backend', proficiency: 40, required: 80, status: 'weak' },
  { id: '4', name: 'System Design', category: 'Architecture', proficiency: 30, required: 85, status: 'weak' },
  { id: '5', name: 'Data Structures', category: 'CS Fundamentals', proficiency: 70, required: 90, status: 'moderate' },
  { id: '6', name: 'Algorithms', category: 'CS Fundamentals', proficiency: 65, required: 90, status: 'moderate' },
  { id: '7', name: 'REST APIs', category: 'Backend', proficiency: 80, required: 85, status: 'strong' },
  { id: '8', name: 'SQL / PostgreSQL', category: 'Database', proficiency: 55, required: 75, status: 'moderate' },
  { id: '9', name: 'Docker', category: 'DevOps', proficiency: 25, required: 70, status: 'weak' },
  { id: '10', name: 'Git / GitHub', category: 'Tools', proficiency: 90, required: 85, status: 'strong' },
];

export const mockRoadmap: RoadmapStep[] = [
  {
    id: '1', week: 1, title: 'Advanced React Patterns',
    description: 'Master React hooks, context API, and performance optimization techniques.',
    skills: ['React.js', 'TypeScript'], duration: '5 days', status: 'completed',
    resources: ['React Docs', 'Kent C. Dodds Blog', 'Frontend Masters'],
  },
  {
    id: '2', week: 2, title: 'Node.js & Express Mastery',
    description: 'Build scalable REST APIs with authentication, middleware, and error handling.',
    skills: ['Node.js', 'REST APIs'], duration: '7 days', status: 'in-progress',
    resources: ['Node.js Docs', 'Express Guide', 'Traversy Media'],
  },
  {
    id: '3', week: 3, title: 'Data Structures Deep Dive',
    description: 'Arrays, trees, graphs, hashmaps — with practice problems on LeetCode.',
    skills: ['Data Structures', 'Algorithms'], duration: '7 days', status: 'pending',
    resources: ['CLRS Book', 'NeetCode', 'LeetCode'],
  },
  {
    id: '4', week: 4, title: 'System Design Fundamentals',
    description: 'Learn scalability, load balancing, caching, and distributed systems.',
    skills: ['System Design'], duration: '7 days', status: 'pending',
    resources: ['System Design Primer', 'Grokking System Design', 'ByteByteGo'],
  },
  {
    id: '5', week: 5, title: 'Database & SQL Mastery',
    description: 'Query optimization, indexing, transactions, and PostgreSQL advanced features.',
    skills: ['SQL / PostgreSQL'], duration: '5 days', status: 'pending',
    resources: ['PostgreSQL Docs', 'Mode Analytics', 'pgexercises.com'],
  },
  {
    id: '6', week: 6, title: 'Docker & DevOps Basics',
    description: 'Containerization, CI/CD pipelines, and cloud deployment fundamentals.',
    skills: ['Docker'], duration: '5 days', status: 'pending',
    resources: ['Docker Docs', 'TechWorld with Nana', 'GitHub Actions'],
  },
];

export const initialMessages: Message[] = [
  {
    id: '1', role: 'assistant',
    content: "Hi Alex! I'm your AI career tutor. I've analyzed your target JD for a **Senior Frontend Engineer** role at Google. Today we're covering **Advanced React Patterns** — a key skill gap I identified. Ready to dive in?",
    timestamp: new Date(Date.now() - 60000),
  },
  {
    id: '2', role: 'user',
    content: 'Yes, let\'s start with React hooks best practices.',
    timestamp: new Date(Date.now() - 45000),
  },
  {
    id: '3', role: 'assistant',
    content: "Great choice! Let's start with **useCallback** and **useMemo** — two hooks that are frequently asked about in Google interviews.\n\n**useCallback** memoizes a function reference, preventing child re-renders when the parent updates. **useMemo** memoizes a computed value.\n\nHere's a practical example:",
    timestamp: new Date(Date.now() - 30000),
    codeExample: `// Without optimization - child re-renders every time Parent renders
function Parent() {
  const [count, setCount] = useState(0);
  const handleClick = () => console.log('clicked');
  return <Child onClick={handleClick} />;
}

// With useCallback - stable function reference
function Parent() {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);
  return <Child onClick={handleClick} />;
}`,
    practiceQuestion: 'When should you use useCallback vs useMemo? Give a real-world example of each.',
  },
];

export const mockQuestions: Question[] = [
  { id: '1', type: 'mcq', question: 'Which React hook is used to perform side effects in function components?', options: ['useState', 'useEffect', 'useContext', 'useReducer'], correctAnswer: 1, difficulty: 'easy', topic: 'React Hooks', explanation: 'useEffect is used for side effects like data fetching, subscriptions, and DOM manipulation.' },
  { id: '2', type: 'mcq', question: 'What is the primary purpose of the Virtual DOM in React?', options: ['To directly manipulate the browser DOM for faster updates', 'To create a lightweight copy of the DOM for efficient diffing and batched updates', 'To cache API responses for better performance', 'To manage component state more efficiently'], correctAnswer: 1, difficulty: 'medium', topic: 'React Internals', explanation: 'The Virtual DOM is a JavaScript representation of the real DOM. React diffs changes and applies minimal updates to the actual DOM.' },
  { id: '3', type: 'mcq', question: 'Which HTTP status code indicates "Not Found"?', options: ['200', '301', '404', '500'], correctAnswer: 2, difficulty: 'easy', topic: 'REST APIs', explanation: '404 Not Found indicates the server cannot find the requested resource.' },
  { id: '4', type: 'mcq', question: 'What does the "S" in SOLID principles stand for?', options: ['Separation of Concerns', 'Single Responsibility Principle', 'Static Typing', 'Synchronous Operations'], correctAnswer: 1, difficulty: 'medium', topic: 'Software Design', explanation: 'Single Responsibility Principle: A class should have only one reason to change.' },
  { id: '5', type: 'mcq', question: 'In TypeScript, what does the `readonly` modifier do?', options: ['Makes the property optional', 'Prevents the property from being modified after initialization', 'Makes the property accessible only within the class', 'Converts the property to a getter'], correctAnswer: 1, difficulty: 'medium', topic: 'TypeScript', explanation: 'readonly prevents a property from being reassigned after it is set during initialization or in the constructor.' },
  { id: '6', type: 'coding', question: 'Write a function that finds the two numbers in an array that add up to a target sum. Return their indices.', code: `function twoSum(nums: number[], target: number): number[] {\n  // Your solution here\n}\n\n// Example:\n// twoSum([2, 7, 11, 15], 9) => [0, 1]`, difficulty: 'medium', topic: 'Data Structures', explanation: 'Optimal solution uses a HashMap for O(n) time complexity.' },
];

export const performanceData = [
  { week: 'Week 1', score: 45 }, { week: 'Week 2', score: 52 },
  { week: 'Week 3', score: 60 }, { week: 'Week 4', score: 58 },
  { week: 'Week 5', score: 67 }, { week: 'Week 6', score: 74 },
];

export const testimonials = [
  { id: '1', name: 'Sarah Chen', role: 'Software Engineer at Meta', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', text: 'HirePath AI completely transformed my preparation. The personalized roadmap identified my exact weak spots and I landed my dream job at Meta in 3 months!', rating: 5 },
  { id: '2', name: 'Marcus Williams', role: 'Full Stack Developer at Stripe', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100', text: 'The AI tutor is incredibly smart — it knew exactly which concepts I was struggling with and adjusted its teaching style. Got 3 offers after using HirePath.', rating: 5 },
  { id: '3', name: 'Priya Patel', role: 'Frontend Engineer at Airbnb', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', text: 'The JD analyzer is a game changer. I uploaded the exact job description and got a tailored 6-week roadmap. The mock tests perfectly matched the actual interview.', rating: 5 },
];

export const pricingPlans = [
  { id: 'free', name: 'Starter', price: 0, period: 'forever', description: 'Get started with AI-powered career prep', features: ['1 JD Analysis per month', 'Basic roadmap generation', '5 AI tutor sessions', '10 practice questions', 'Community support'], cta: 'Get Started Free', highlighted: false },
  { id: 'pro', name: 'Pro', price: 29, period: 'month', description: 'Full access for serious job seekers', features: ['Unlimited JD analyses', 'Personalized roadmaps', 'Unlimited AI tutor sessions', 'Full question bank (500+)', 'Mock interviews with AI feedback', 'Career readiness tracking', 'Priority support'], cta: 'Start 7-Day Free Trial', highlighted: true },
  { id: 'team', name: 'Team', price: 79, period: 'month', description: 'For bootcamps and study groups', features: ['Everything in Pro', 'Up to 10 team members', 'Team progress dashboard', 'Group study sessions', 'Custom company prep packs', 'Dedicated account manager'], cta: 'Contact Sales', highlighted: false },
];

export const features = [
  { icon: 'Brain', title: 'AI-Powered JD Analysis', description: 'Upload any job description and our AI extracts required skills, technologies, and competencies instantly.' },
  { icon: 'Map', title: 'Personalized Roadmaps', description: 'Get a custom week-by-week learning plan tailored to your current skills and target role.' },
  { icon: 'MessageSquare', title: 'AI Career Tutor', description: 'Chat with your personal AI tutor that explains concepts, provides code examples, and answers questions.' },
  { icon: 'BarChart2', title: 'Smart Assessments', description: 'Adaptive tests that focus on your weak areas and simulate real interview conditions.' },
  { icon: 'TrendingUp', title: 'Career Readiness Score', description: 'Track your readiness percentage in real-time with detailed skill gap analysis.' },
  { icon: 'Mic', title: 'Voice AI Tutor', description: 'Practice verbal explanations with our voice-enabled AI tutor for better interview confidence.' },
];

// Founder / Team mock data
export const mockStudents: StudentRecord[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex.johnson@email.com', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Google', skillLevel: 'intermediate', readinessScore: 67, streak: 12, lastActive: '2 hours ago', coursesCompleted: 4, avgScore: 78, status: 'active' },
  { id: '2', name: 'Emily Zhang', email: 'emily.zhang@email.com', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Meta', skillLevel: 'advanced', readinessScore: 85, streak: 21, lastActive: '30 min ago', coursesCompleted: 8, avgScore: 91, status: 'active' },
  { id: '3', name: 'James Rivera', email: 'james.r@email.com', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Amazon', skillLevel: 'beginner', readinessScore: 32, streak: 0, lastActive: '3 days ago', coursesCompleted: 1, avgScore: 45, status: 'at-risk' },
  { id: '4', name: 'Priya Patel', email: 'priya.p@email.com', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Stripe', skillLevel: 'intermediate', readinessScore: 72, streak: 8, lastActive: '1 day ago', coursesCompleted: 5, avgScore: 82, status: 'active' },
  { id: '5', name: 'Marcus Williams', email: 'marcus.w@email.com', avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Microsoft', skillLevel: 'intermediate', readinessScore: 58, streak: 3, lastActive: '5 hours ago', coursesCompleted: 3, avgScore: 68, status: 'active' },
  { id: '6', name: 'Sofia Kim', email: 'sofia.k@email.com', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Apple', skillLevel: 'beginner', readinessScore: 15, streak: 0, lastActive: '1 week ago', coursesCompleted: 0, avgScore: 30, status: 'inactive' },
  { id: '7', name: 'David Chen', email: 'david.c@email.com', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Netflix', skillLevel: 'advanced', readinessScore: 91, streak: 30, lastActive: '10 min ago', coursesCompleted: 10, avgScore: 94, status: 'active' },
  { id: '8', name: 'Aisha Okafor', email: 'aisha.o@email.com', avatar: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=100', targetCompany: 'Google', skillLevel: 'intermediate', readinessScore: 44, streak: 1, lastActive: '2 days ago', coursesCompleted: 2, avgScore: 55, status: 'at-risk' },
];

export const mockCourses: CourseRecord[] = [
  { id: '1', title: 'Advanced React Patterns', category: 'Frontend', students: 234, completionRate: 72, avgRating: 4.8, status: 'published', lastUpdated: '2 days ago', modules: 12 },
  { id: '2', title: 'Node.js & Express Mastery', category: 'Backend', students: 189, completionRate: 58, avgRating: 4.6, status: 'published', lastUpdated: '1 week ago', modules: 15 },
  { id: '3', title: 'Data Structures Deep Dive', category: 'CS Fundamentals', students: 312, completionRate: 45, avgRating: 4.9, status: 'published', lastUpdated: '3 days ago', modules: 20 },
  { id: '4', title: 'System Design Fundamentals', category: 'Architecture', students: 156, completionRate: 38, avgRating: 4.7, status: 'published', lastUpdated: '5 days ago', modules: 10 },
  { id: '5', title: 'AWS Cloud Practitioner Prep', category: 'Cloud', students: 0, completionRate: 0, avgRating: 0, status: 'draft', lastUpdated: '1 day ago', modules: 8 },
  { id: '6', title: 'SQL & PostgreSQL Mastery', category: 'Database', students: 98, completionRate: 65, avgRating: 4.5, status: 'published', lastUpdated: '2 weeks ago', modules: 14 },
  { id: '7', title: 'Legacy Java Patterns', category: 'Backend', students: 12, completionRate: 10, avgRating: 3.2, status: 'archived', lastUpdated: '3 months ago', modules: 8 },
];

export const founderAnalytics = {
  totalStudents: 847,
  activeStudents: 623,
  avgReadiness: 61,
  avgScore: 72,
  completionRate: 54,
  monthlyGrowth: 18,
  topCompanies: [
    { name: 'Google', count: 234 }, { name: 'Meta', count: 189 },
    { name: 'Amazon', count: 156 }, { name: 'Microsoft', count: 134 },
    { name: 'Apple', count: 98 },
  ],
  weeklySignups: [
    { week: 'W1', count: 42 }, { week: 'W2', count: 58 },
    { week: 'W3', count: 71 }, { week: 'W4', count: 65 },
    { week: 'W5', count: 89 }, { week: 'W6', count: 102 },
  ],
  readinessDistribution: [
    { range: '0-20%', count: 45 }, { range: '20-40%', count: 89 },
    { range: '40-60%', count: 156 }, { range: '60-80%', count: 312 },
    { range: '80-100%', count: 245 },
  ],
};
