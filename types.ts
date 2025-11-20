export interface Set {
  id: string;
  weight: number;
  reps: number;
  // Cardio specific fields
  time?: number;      // minutes
  speed?: number;     // km/h
  incline?: number;   // %
  distance?: number;  // km
}

export interface ExerciseEntry {
  id: string;
  name: string;
  sets: Set[];
  gifUrl?: string;
}

export interface Workout {
  id: string;
  date: string; // ISO Date string
  timestamp: number;
  exercises: ExerciseEntry[];
}

export type ExerciseType = 'fuerza' | 'cardio';

export interface ExerciseDefinition {
  name: string;
  category: string; // e.g., "Pecho", "Espalda", "General"
  type: ExerciseType;
  imageUrl: string; 
}

export enum Tab {
  SUMMARY = 'summary',
  LOGGER = 'logger',
  HISTORY = 'history'
}

export type HistoryViewMode = 'date' | 'exercise';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  photoUrl?: string;
}