import { TestBed } from '@angular/core/testing';
import { HabitService } from './habit.service';
import { Habit } from '../models/habit.model';

describe('HabitService', () => {
  let service: HabitService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(HabitService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('should return empty array when no habits exist', () => {
      expect(service.show()).toEqual([]);
    });

    it('should return habits from localStorage on init', () => {
      const habits: Habit[] = [
        {
          id: 'test-id-1',
          name: '早起き',
          type: 'good',
          status: 'tobe',
          createdAt: new Date('2025-01-01'),
          updatedAt: new Date('2025-01-01'),
        },
      ];
      localStorage.setItem('habits', JSON.stringify(habits));

      // Re-create service to trigger load from localStorage
      const freshService = TestBed.inject(HabitService);
      // Service is singleton, so we need a new TestBed
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({});
      const reloadedService = TestBed.inject(HabitService);

      expect(reloadedService.show().length).toBe(1);
      expect(reloadedService.show()[0].name).toBe('早起き');
    });
  });

  describe('add', () => {
    it('should add a habit and return it with generated id and timestamps', () => {
      const input = {
        name: '読書',
        description: '毎日30分読書する',
        type: 'good' as const,
        status: 'tobe' as const,
      };

      const added = service.add(input);

      expect(added.id).toBeTruthy();
      expect(added.name).toBe('読書');
      expect(added.description).toBe('毎日30分読書する');
      expect(added.type).toBe('good');
      expect(added.status).toBe('tobe');
      expect(added.createdAt).toBeInstanceOf(Date);
      expect(added.updatedAt).toBeInstanceOf(Date);
    });

    it('should add the habit to the habits list', () => {
      service.add({
        name: '運動',
        type: 'good',
        status: 'tobe',
      });

      expect(service.show().length).toBe(1);
      expect(service.show()[0].name).toBe('運動');
    });

    it('should persist habits to localStorage', () => {
      service.add({
        name: '瞑想',
        type: 'good',
        status: 'tobe',
      });

      const stored = JSON.parse(localStorage.getItem('habits') || '[]');
      expect(stored.length).toBe(1);
      expect(stored[0].name).toBe('瞑想');
    });

    it('should add multiple habits', () => {
      service.add({ name: '読書', type: 'good', status: 'tobe' });
      service.add({ name: '運動', type: 'good', status: 'tobe' });
      service.add({ name: '夜更かし', type: 'bad', status: 'unstable' });

      expect(service.show().length).toBe(3);
    });

    it('should handle optional fields', () => {
      const added = service.add({
        name: 'テスト習慣',
        type: 'neutral',
        status: 'tobe',
      });

      expect(added.description).toBeUndefined();
      expect(added.friction).toBeUndefined();
      expect(added.stackingId).toBeUndefined();
    });
  });
});
