import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HabitList } from './habit-list';
import { HabitService } from '../../services/habit.service';

describe('HabitList', () => {
  let component: HabitList;
  let fixture: ComponentFixture<HabitList>;
  let service: HabitService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [HabitList],
      providers: [provideRouter([])],
    }).compileComponents();

    service = TestBed.inject(HabitService);
    fixture = TestBed.createComponent(HabitList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show empty message when no habits exist', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('習慣がまだありません');
  });

  it('should display habits when they exist', async () => {
    service.add({ name: '早起き', type: 'good', status: 'tobe' });
    service.add({ name: '読書', type: 'neutral', status: 'stable' });

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('早起き');
    expect(compiled.textContent).toContain('読書');
  });

  it('should display habit type', async () => {
    service.add({ name: '早起き', type: 'good', status: 'tobe' });

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const typeElement = compiled.querySelector('[data-testid="habit-type"]');
    expect(typeElement?.textContent).toContain('good');
  });

  it('should display habit status', async () => {
    service.add({ name: '早起き', type: 'good', status: 'tobe' });

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const statusElement = compiled.querySelector('[data-testid="habit-status"]');
    expect(statusElement?.textContent).toContain('tobe');
  });

  it('should have a link to add new habit', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const addLink = compiled.querySelector('a[href="/habits/new"]');
    expect(addLink).toBeTruthy();
  });
});
