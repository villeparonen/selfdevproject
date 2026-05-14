import { describe, expect, it } from 'vitest';

import type { Workout } from '@fitness-ai/shared';

import type { WorkoutRepository } from '../repositories/workoutRepository.js';
import { createCreateWorkoutService } from '../services/createWorkoutService.js';


describe('createWorkoutService', () => {
  it('creates a workout with generated id and createdAt timestamp', async () => {
    const savedWorkouts: Workout[] = [];

    const fakeRepository: WorkoutRepository = {
      createWorkout: async (workout) => {
        savedWorkouts.push(workout);
      },
    };

    const createWorkout = createCreateWorkoutService({
    workoutRepository: fakeRepository,
    idGenerator: () => 'workout-123',
    clock: () => '2026-05-12T12:00:00.000Z',
    });

    const result = await createWorkout('demo-user', {
      date: '2026-05-10',
      workoutName: 'Leg day',
      fatigueLevel: 3,
      exercises: [
        {
          exerciseId: 'squat',
          name: 'Squat',
          orderIndex: 1,
          sets: [
            {
              setId: 'set-1',
              reps: 5,
              weight: 100,
            },
          ],
        },
      ],
    });

    expect(result.workout.userId).toBe('demo-user');
    expect(result.workout.date).toBe('2026-05-10');
    expect(result.workout.workoutName).toBe('Leg day');
    expect(result.workout.workoutId).toBeTruthy();
    expect(result.workout.createdAt).toBeTruthy();
    expect(result.workout.workoutId).toBe('workout-123');
    expect(result.workout.createdAt).toBe('2026-05-12T12:00:00.000Z');
    expect(result.workout.exercises).toHaveLength(1);

    expect(savedWorkouts).toHaveLength(1);
    expect(savedWorkouts[0]).toEqual(result.workout);
  });
});