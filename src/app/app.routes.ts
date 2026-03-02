import { Routes } from '@angular/router';
import { HabitList } from './features/habit-list/habit-list';
import { HabitForm } from './features/habit-form/habit-form';

export const routes: Routes = [
  { path: '', redirectTo: 'habits', pathMatch: 'full' },
  { path: 'habits', component: HabitList },
  { path: 'habits/new', component: HabitForm },
];
