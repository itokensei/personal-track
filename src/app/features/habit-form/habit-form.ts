import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-habit-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './habit-form.html',
  styleUrl: './habit-form.scss',
})
export class HabitForm {
  private readonly fb = inject(FormBuilder);
  private readonly habitService = inject(HabitService);
  private readonly router = inject(Router);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: [''],
    type: ['good' as 'good' | 'neutral' | 'bad'],
    status: ['tobe' as 'tobe' | 'unstable' | 'stable' | 'removed'],
    friction: [''],
  });

  onSubmit(): void {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();
    this.habitService.add({
      name: value.name,
      description: value.description,
      type: value.type,
      status: value.status,
      friction: value.friction,
    });
    this.router.navigate(['/habits']);
  }
}
