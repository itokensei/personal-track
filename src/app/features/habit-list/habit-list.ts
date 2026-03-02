import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-habit-list',
  imports: [RouterLink],
  templateUrl: './habit-list.html',
  styleUrl: './habit-list.scss',
})
export class HabitList {
  private readonly habitService = inject(HabitService);
  protected readonly habits = this.habitService.show;
}
