import { Injectable, signal } from '@angular/core';
import { Habit } from '../models/habit.model';

type HabitInput = Omit<Habit, 'id' | 'createdAt' | 'updatedAt'>;

const STORAGE_KEY = 'habits';

@Injectable({ providedIn: 'root' })
export class HabitService {
  private readonly _habits = signal<Habit[]>(this.loadFromStorage());

  readonly show = this._habits.asReadonly();

  add(input: HabitInput): Habit {
    const now = new Date();
    const habit: Habit = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    this._habits.update((habits) => [...habits, habit]);
    this.saveToStorage();
    return habit;
  }

  private loadFromStorage(): Habit[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Habit[];
    return parsed.map((h) => ({
      ...h,
      createdAt: new Date(h.createdAt),
      updatedAt: new Date(h.updatedAt),
    }));
  }

  private saveToStorage(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this._habits()));
  }
}
