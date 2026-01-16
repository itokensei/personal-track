export interface Habit {
  id: string;
  name: string;
  description?: string;
  type: 'good' | 'neutral' | 'bad';
  status: 'tobe' | 'unstable' | 'stable' | 'removed';
  friction?: string;
  stacking?: Stacking;
  createdAt: Date;
  updatedAt: Date;
}

type Stacking = Habit & {type: 'good'|'neutral', status: 'stable'};

const exampleHabit: Stacking = {id: '1', name: 'Drink Water', type: 'good', status: 'stable', createdAt: new Date(), updatedAt: new Date()};

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  createdAt: Date;
}

export const HABIT_FORMATION_DAYS = 66;
