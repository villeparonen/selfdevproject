import { z } from 'zod';

export const workoutSetSchema = z.object({
  setId: z.string().min(1),
  reps: z.number().int().positive(),
  weight: z.number().nonnegative(),
  rir: z.number().int().min(0).max(10).optional(),
  rpe: z.number().min(0).max(10).optional(),
  notes: z.string().optional(),
});

export const workoutExerciseSchema = z.object({
  exerciseId: z.string().min(1),
  name: z.string().min(1),
  orderIndex: z.number().int().nonnegative(),
  sets: z.array(workoutSetSchema).min(1),
});

export const createWorkoutRequestSchema = z.object({
  date: z.string().min(1),
  workoutName: z.string().optional(),
  exercises: z.array(workoutExerciseSchema).min(1),
  notes: z.string().optional(),
  fatigueLevel: z.number().int().min(1).max(5).optional(),
});