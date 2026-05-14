import type {
  CreateWorkoutRequest,
  CreateWorkoutResponse,
  Workout,
} from '@fitness-ai/shared';

import type { WorkoutRepository } from '../repositories/workoutRepository.js';

type CreateWorkoutServiceDependencies = {
  workoutRepository: WorkoutRepository;
  idGenerator: () => string;
  clock: () => string;
};

export const createCreateWorkoutService = ({
  workoutRepository,
  idGenerator,
  clock,
}: CreateWorkoutServiceDependencies) => {
  return async (
    userId: string,
    request: CreateWorkoutRequest,
  ): Promise<CreateWorkoutResponse> => {
    const workout: Workout = {
      workoutId: idGenerator(),
      userId,
      date: request.date,
      workoutName: request.workoutName,
      exercises: request.exercises,
      notes: request.notes,
      fatigueLevel: request.fatigueLevel,
      createdAt: clock(),
    };

    await workoutRepository.createWorkout(workout);

    return {
      workout,
    };
  };
};