# Domain Model

## User

Represents the person using the application.

The user can:
- log workouts
- follow training programs
- track habits and routines
- receive AI recommendations
- view analytics and progress

Data:
- userId
- name
- email
- timezone
- createdAt
- preferences
- fitness goals

Relationships:
- owns Workouts
- owns Training Programs
- owns Habits
- receives AI Recommendations

---

## Workout

Represents a single completed training session.

A workout contains exercises and workout sets performed during a specific day.

Data:
- workoutId
- userId
- date
- duration
- workoutName
- notes
- fatigueLevel
- mood
- completed
- createdAt

Relationships:
- belongs to User
- contains Exercises
- may belong to a Training Program

---

## Exercise

Represents a single exercise performed during a workout.

Examples:
- Bench Press
- Squat
- Romanian Deadlift

The application must support both predefined and fully custom exercises.

Data:
- exerciseId
- name
- category
- muscleGroup
- equipment
- notes
- customExercise
- orderIndex

Relationships:
- belongs to Workout
- contains Workout Sets

---

## Workout Set

Represents one performed set for an exercise.

This is the core progression-tracking entity.

Data:
- setId
- reps
- weight
- rir
- rpe
- duration
- restTime
- completed
- notes

Relationships:
- belongs to Exercise

---

## Training Program

Represents a structured training plan.

A program defines:
- workout split
- exercise selection
- progression structure
- training goals

Programs can evolve over time based on AI analysis.

Data:
- programId
- userId
- name
- description
- goal
- active
- createdAt
- updatedAt

Relationships:
- belongs to User
- contains planned Workouts
- may generate AI Recommendations

---

## Planned Workout

Represents a scheduled or recommended future workout.

This separates planning from completed workout history.

Data:
- plannedWorkoutId
- date
- workoutType
- exercises
- targetVolume
- targetIntensity
- notes

Relationships:
- belongs to Training Program
- may become a completed Workout

---

## AI Recommendation

Represents an AI-generated recommendation, analysis, or coaching message.

Examples:
- reduce volume
- increase recovery
- change exercise
- motivational coaching
- progression analysis

AI recommendations should always include explanations.

Data:
- recommendationId
- userId
- type
- title
- explanation
- recommendationText
- createdAt
- confidenceScore

Relationships:
- belongs to User
- may relate to Workouts
- may relate to Exercises
- may modify Training Programs

---

## Progress Snapshot

Represents calculated progress metrics at a specific point in time.

Used for:
- graphs
- trends
- predictions
- analytics

Data:
- snapshotId
- userId
- date
- exerciseProgress
- estimatedStrength
- weeklyVolume
- consistencyScore
- recoveryScore

Relationships:
- belongs to User
- derived from Workouts

---

## Habit

Represents a trackable routine or behavior.

Habits are intentionally flexible and not limited to fitness.

Examples:
- sleep tracking
- meditation
- reading
- stretching
- limiting bad habits

Data:
- habitId
- userId
- name
- category
- targetFrequency
- positiveHabit
- createdAt
- active

Relationships:
- belongs to User
- contains Habit Entries

---

## Habit Entry

Represents one logged occurrence of a habit.

Data:
- entryId
- habitId
- date
- value
- notes
- completed

Relationships:
- belongs to Habit

---

## Achievement

Represents a motivational milestone or accomplishment.

Examples:
- 30-day streak
- new personal record
- consistency milestone

Data:
- achievementId
- userId
- type
- title
- description
- unlockedAt

Relationships:
- belongs to User

---

## Prediction

Represents AI-generated future performance estimates.

Examples:
- projected bench press progress
- consistency forecasts
- recovery predictions

Predictions should always be presented as estimates, not guarantees.

Data:
- predictionId
- userId
- type
- predictionText
- predictedValue
- timeframe
- confidenceScore
- createdAt

Relationships:
- belongs to User
- derived from Progress Snapshots
- derived from Workout history