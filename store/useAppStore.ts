import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Comment, Question, QuestionStatus } from '../types';

const INITIAL_QUESTIONS: Question[] = [
  {
    id: '1',
    title: 'What is React Native?',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?',
    status: 'open',
    createdAt: '2026-02-01T10:30:00.000Z',
    authorUsername: 'Raden',
    comments: []
  },
  {
    id: '2',
    title: 'Can you help me to styling using Tailwind?',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?',
    status: 'answered',
    createdAt: '2026-02-01T14:45:00.000Z',
    authorUsername: 'Nanda',
    comments: [
      {
        id: 'c1',
        questionId: '2',
        content: 'Sure! Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
        authorUsername: 'Nando',
        createdAt: '2026-02-01T20:45:00.000Z',
      },
      {
        id: 'c2',
        questionId: '2',
        content: 'Thanks for the info!',
        authorUsername: 'Nanda',
        createdAt: '2023-06-21T21:00:00.000Z',
      }
    ]
  }
];

interface AppState {
  user: string | null;
  questions: Question[];
  login: (username: string) => void;
  logout: () => void;
  addQuestion: (title: string, description: string) => void;
  updateQuestion: (id: string, title: string, description: string, status: QuestionStatus) => void;
  deleteQuestion: (id: string) => void;
  getQuestionById: (id: string) => Question | undefined;
  addComment: (questionId: string, content: string) => void;
  updateComment: (questionId: string, commentId: string, content: string) => void;
  deleteComment: (questionId: string, commentId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      questions: INITIAL_QUESTIONS,

      login: (username) => set({ user: username }),

      logout: () => set({ user: null }),

      addQuestion: (title, description) => {
        const newQuestion: Question = {
          id: Date.now().toString(),
          title,
          description,
          status: 'open',
          createdAt: new Date().toISOString(),
          authorUsername: get().user || 'User',
          comments: [],
        };
        set((state) => ({ questions: [newQuestion, ...state.questions] }));
      },

      updateQuestion: (id, title, description, status) => {
        set((state) => ({
          questions: state.questions.map((q) =>
            q.id === id ? { ...q, title, description, status } : q
          ),
        }));
      },

      deleteQuestion: (id) => {
        set((state) => ({
          questions: state.questions.filter((q) => q.id !== id),
        }));
      },

      getQuestionById: (id) => {
        return get().questions.find((q) => q.id === id);
      },

      addComment: (questionId, content) => {
        const newComment: Comment = {
          id: Date.now().toString(),
          questionId,
          content,
          authorUsername: get().user || 'User',
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          questions: state.questions.map((q) =>
            q.id === questionId
              ? { ...q, comments: [...(q.comments ?? []), newComment] }
              : q
          ),
        }));
      },

      updateComment: (questionId, commentId, content) => {
        set((state) => ({
          questions: state.questions.map((q) =>
            q.id === questionId
              ? {
                ...q,
                comments: (q.comments ?? []).map((c) =>
                  c.id === commentId ? { ...c, content } : c
                ),
              }
              : q
          ),
        }));
      },

      deleteComment: (questionId, commentId) => {
        set((state) => ({
          questions: state.questions.map((q) =>
            q.id === questionId
              ? {
                ...q,
                comments: (q.comments ?? []).filter((c) => c.id !== commentId),
              }
              : q
          ),
        }));
      },

    }),
    {
      name: 'stackunderflow-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

useAppStore.persist.clearStorage()