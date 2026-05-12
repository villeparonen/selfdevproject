import crypto from 'node:crypto';

import type {
  CreateWorkoutRequest,
  CreateWorkoutResponse,
  Workout,
} from '@fitness-ai/shared';

import type { WorkoutRepository } from '../repositories/workoutRepository.js';

type CreateWorkoutServiceDependencies = {
  workoutRepository: WorkoutRepository;
};

export const createCreateWorkoutService = ({
  workoutRepository,
}: CreateWorkoutServiceDependencies) => {
  return async (
    userId: string,
    request: CreateWorkoutRequest,
  ): Promise<CreateWorkoutResponse> => {
    const workout: Workout = {
      workoutId: crypto.randomUUID(),
      userId,
      date: request.date,
      workoutName: request.workoutName,
      exercises: request.exercises,
      notes: request.notes,
      fatigueLevel: request.fatigueLevel,
      createdAt: new Date().toISOString(),
    };

    await workoutRepository.createWorkout(workout);

    return {
      workout,
    };
  };
};