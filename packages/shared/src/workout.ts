export type WorkoutSet = {
  setId: string;
  reps: number;
  weight: number;
  rir?: number;
  rpe?: number;
  notes?: string;
};

export type WorkoutExercise = {
  exerciseId: string;
  name: string;
  orderIndex: number;
  sets: WorkoutSet[];
};

export type Workout = {
  workoutId: string;
  userId: string;
  date: string;
  workoutName?: string;
  exercises: WorkoutExercise[];
  notes?: string;
  fatigueLevel?: number;
  createdAt: string;
};

export type CreateWorkoutRequest = {
  date: string;
  workoutName?: string;
  exercises: WorkoutExercise[];
  notes?: string;
  fatigueLevel?: number;
};

export type CreateWorkoutResponse = {
  workout: Workout;
};