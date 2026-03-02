export interface Habit {
  id: string;
  name: string;
  description?: string;
  type: 'good' | 'neutral' | 'bad';
  status: 'tobe' | 'unstable' | 'stable' | 'removed';
  friction?: string;
  stackingId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  createdAt: Date;
}

export const HABIT_FORMATION_DAYS = 66;
