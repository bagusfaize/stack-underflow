export interface User {
  id: string;
  username: string;
  email: string;
}

export type QuestionStatus = 'open' | 'answered' | 'closed';

export interface Question {
  id: string;
  title: string;
  description: string;
  status: QuestionStatus;
  createdAt: string;
  authorUsername: string;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  questionId: string;
  content: string;
  authorUsername: string;
  createdAt: string;
}