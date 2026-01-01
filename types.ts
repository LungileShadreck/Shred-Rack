
export type Mood = 'Low' | 'Neutral' | 'Good';

export interface DailyLog {
  date: string; // ISO string YYYY-MM-DD
  weight?: number;
  mood?: Mood;
  verseViewed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  category: 'Push' | 'Pull' | 'Legs' | 'Warm-Up' | 'Cool Down';
  description?: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  exerciseIds: string[];
}

export interface AppState {
  logs: Record<string, DailyLog>;
  plans: WorkoutPlan[];
  customExercises: Exercise[];
  showUpStreak: number;
  fullDayStreak: number;
  lastUpdateDate: string | null;
}

export type Persona = 'Babose' | 'Shadreck' | 'Boss';

export interface MotivationalMessage {
  text: string;
  persona: Persona;
}
