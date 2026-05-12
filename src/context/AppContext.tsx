'use client';
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { UserProfile, ExamSession, FlashCard, ChatMessage, StudyTask } from '@/lib/types';

interface AppState {
  user: UserProfile | null;
  isOnboarded: boolean;
  courseProgress: Record<string, number>;
  topicMastery: Record<string, number>;
  examSessions: ExamSession[];
  flashcards: FlashCard[];
  chatHistory: ChatMessage[];
  studyTasks: StudyTask[];
  focusMode: boolean;
  theme: 'dark';
}

type AppAction =
  | { type: 'SET_USER'; payload: UserProfile }
  | { type: 'SET_ONBOARDED'; payload: boolean }
  | { type: 'UPDATE_PROGRESS'; payload: { courseId: string; progress: number } }
  | { type: 'UPDATE_MASTERY'; payload: { topicId: string; score: number } }
  | { type: 'ADD_EXAM_SESSION'; payload: ExamSession }
  | { type: 'UPDATE_EXAM_SESSION'; payload: ExamSession }
  | { type: 'ADD_FLASHCARD'; payload: FlashCard }
  | { type: 'UPDATE_FLASHCARD'; payload: FlashCard }
  | { type: 'ADD_CHAT_MESSAGE'; payload: ChatMessage }
  | { type: 'ADD_STUDY_TASK'; payload: StudyTask }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'TOGGLE_FOCUS'; payload?: undefined }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'INCREMENT_STREAK'; payload?: undefined }
  | { type: 'ADD_BADGE'; payload: string }
  | { type: 'LOAD_STATE'; payload: AppState };

const initialState: AppState = {
  user: null,
  isOnboarded: false,
  courseProgress: {},
  topicMastery: {},
  examSessions: [],
  flashcards: [],
  chatHistory: [],
  studyTasks: [],
  focusMode: false,
  theme: 'dark',
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_ONBOARDED':
      return { ...state, isOnboarded: action.payload };
    case 'UPDATE_PROGRESS':
      return { ...state, courseProgress: { ...state.courseProgress, [action.payload.courseId]: action.payload.progress } };
    case 'UPDATE_MASTERY':
      return { ...state, topicMastery: { ...state.topicMastery, [action.payload.topicId]: action.payload.score } };
    case 'ADD_EXAM_SESSION':
      return { ...state, examSessions: [...state.examSessions, action.payload] };
    case 'UPDATE_EXAM_SESSION':
      return { ...state, examSessions: state.examSessions.map(s => s.id === action.payload.id ? action.payload : s) };
    case 'ADD_FLASHCARD':
      return { ...state, flashcards: [...state.flashcards, action.payload] };
    case 'UPDATE_FLASHCARD':
      return { ...state, flashcards: state.flashcards.map(f => f.id === action.payload.id ? action.payload : f) };
    case 'ADD_CHAT_MESSAGE':
      return { ...state, chatHistory: [...state.chatHistory, action.payload] };
    case 'ADD_STUDY_TASK':
      return { ...state, studyTasks: [...state.studyTasks, action.payload] };
    case 'TOGGLE_TASK':
      return { ...state, studyTasks: state.studyTasks.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t) };
    case 'TOGGLE_FOCUS':
      return { ...state, focusMode: !state.focusMode };
    case 'ADD_XP':
      return { ...state, user: state.user ? { ...state.user, xp: state.user.xp + action.payload } : null };
    case 'INCREMENT_STREAK':
      return { ...state, user: state.user ? { ...state.user, streak: state.user.streak + 1 } : null };
    case 'ADD_BADGE':
      return { ...state, user: state.user ? { ...state.user, badges: [...state.user.badges, action.payload] } : null };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({ state: initialState, dispatch: () => null });

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem('elsie-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', payload: { ...initialState, ...parsed } });
      } catch { /* ignore parse errors */ }
    }
  }, []);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('elsie-state', JSON.stringify(state));
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
