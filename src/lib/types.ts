export interface UserProfile {
  id: string;
  name: string;
  age: number;
  curriculum: 'IB' | 'Cambridge' | 'CBC';
  grade: string;
  subjects: string[];
  learningGoals: string[];
  examDate: string;
  studyHoursPerDay: number;
  learningPreferences: string[];
  diagnosticResults?: DiagnosticResult;
  xp: number;
  streak: number;
  badges: string[];
  joinDate: string;
}

export interface DiagnosticResult {
  subject: string;
  readinessScore: number;
  strengths: string[];
  weaknesses: string[];
  topicScores: Record<string, number>;
}

export interface Curriculum {
  id: string;
  name: string;
  code: 'IB' | 'Cambridge' | 'CBC';
  grades: string[];
  subjects: Subject[];
}

export interface Subject {
  id: string;
  name: string;
  curriculum: string;
  level?: string;
  topics: Topic[];
  icon: string;
}

export interface Topic {
  id: string;
  name: string;
  subtopics: Subtopic[];
  order: number;
}

export interface Subtopic {
  id: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'standard' | 'advanced';
}

export interface Lesson {
  id: string;
  topicId: string;
  subtopicId: string;
  title: string;
  content: string;
  visualExplanations: string[];
  workedExamples: WorkedExample[];
  keyPoints: string[];
  difficulty: 'beginner' | 'standard' | 'advanced';
  estimatedMinutes: number;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface ExamQuestion {
  id: string;
  curriculum: 'IB' | 'Cambridge' | 'CBC';
  subject: string;
  topic: string;
  paper?: string;
  type: 'mcq' | 'short_answer' | 'structured' | 'essay';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options?: string[];
  correctAnswer: string;
  markScheme: string;
  aiExplanation: string;
  marks: number;
  timeMinutes: number;
}

export interface ExamSession {
  id: string;
  subject: string;
  curriculum: string;
  questions: ExamQuestion[];
  answers: Record<string, string>;
  startTime: number;
  endTime?: number;
  totalMarks: number;
  scoredMarks: number;
  completed: boolean;
}

export interface FlashCard {
  id: string;
  front: string;
  back: string;
  subject: string;
  topic: string;
  nextReview: number;
  interval: number;
  easeFactor: number;
}

export interface StudyPlan {
  id: string;
  date: string;
  tasks: StudyTask[];
}

export interface StudyTask {
  id: string;
  title: string;
  type: 'lesson' | 'quiz' | 'revision' | 'exam_prep' | 'flashcards';
  subject: string;
  duration: number;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface SubjectSwitch {
  fromSubject: string;
  toSubject: string;
  gapAnalysis: GapItem[];
  bridgeCourse: BridgeModule[];
  readinessScore: number;
}

export interface GapItem {
  topic: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface BridgeModule {
  month: number;
  title: string;
  topics: string[];
  estimatedHours: number;
}

export interface PerformanceData {
  subject: string;
  topicMastery: Record<string, number>;
  examReadiness: number;
  predictedGrade: string;
  probabilityOfTarget: number;
  retentionRisks: string[];
  weeklyScores: number[];
  studyTimeHours: number[];
}
