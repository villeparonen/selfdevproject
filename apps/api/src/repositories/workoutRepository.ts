import type { Workout } from '@fitness-ai/shared';

export type WorkoutRepository = {
  createWorkout: (workout: Workout) => Promise<void>;
};

export const workoutRepository: WorkoutRepository = {
  createWorkout: async (workout) => {
    console.log('Saving workout', workout);
  },
};