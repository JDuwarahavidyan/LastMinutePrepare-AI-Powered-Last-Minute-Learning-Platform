// Core data types for the application

export interface Project {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  userId: string;
  filesCount: number;
  lastModified: string;
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
  projectId: string;
  url?: string;
  selected?: boolean;
}

export interface PDF {
  id: string;
  name: string;
  uploadDate: string;
  size: string;
  pages: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Quiz {
  id: string;
  pdfId: string;
  projectId: string;
  fileIds: string[];
  title: string;
  questions: Question[];
  createdAt: string;
}

export interface Flashcard {
  id: string;
  pdfId: string;
  projectId: string;
  fileIds: string[];
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Summary {
  id: string;
  pdfId: string;
  projectId: string;
  fileIds: string[];
  chapter: string;
  content: string;
  generatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DashboardStats {
  totalPDFs: number;
  quizzesGenerated: number;
  flashcardsCount: number;
  studyTime: string;
}
