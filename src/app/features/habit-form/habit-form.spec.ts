import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { HabitForm } from './habit-form';
import { HabitService } from '../../services/habit.service';

describe('HabitForm', () => {
  let component: HabitForm;
  let fixture: ComponentFixture<HabitForm>;
  let service: HabitService;
  let router: Router;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [HabitForm],
      providers: [provideRouter([])],
    }).compileComponents();

    service = TestBed.inject(HabitService);
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(HabitForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a form with required fields', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('input[formControlName="name"]')).toBeTruthy();
    expect(compiled.querySelector('select[formControlName="type"]')).toBeTruthy();
    expect(compiled.querySelector('select[formControlName="status"]')).toBeTruthy();
  });

  it('should have optional fields', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('textarea[formControlName="description"]')).toBeTruthy();
    expect(compiled.querySelector('input[formControlName="friction"]')).toBeTruthy();
  });

  it('should disable submit when name is empty', () => {
    component.form.patchValue({ name: '' });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const submitButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submitButton.disabled).toBe(true);
  });

  it('should enable submit when name is filled', () => {
    component.form.patchValue({ name: '早起き' });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const submitButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submitButton.disabled).toBe(false);
  });

  it('should add habit and navigate to /habits on submit', () => {
    const navigateSpy = vi.spyOn(router, 'navigate');
    const addSpy = vi.spyOn(service, 'add');

    component.form.patchValue({
      name: '読書',
      description: '毎日30分',
      type: 'good',
      status: 'tobe',
      friction: '',
    });

    component.onSubmit();

    expect(addSpy).toHaveBeenCalledWith({
      name: '読書',
      description: '毎日30分',
      type: 'good',
      status: 'tobe',
      friction: '',
    });
    expect(navigateSpy).toHaveBeenCalledWith(['/habits']);
  });

  it('should not submit when form is invalid', () => {
    const addSpy = vi.spyOn(service, 'add');

    component.form.patchValue({ name: '' });
    component.onSubmit();

    expect(addSpy).not.toHaveBeenCalled();
  });
});
