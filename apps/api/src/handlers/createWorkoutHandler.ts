import type { APIGatewayProxyHandlerV2 } from 'aws-lambda';

import type { CreateWorkoutRequest } from '@fitness-ai/shared';

import { workoutRepository } from '../repositories/workoutRepository.js';
import { createCreateWorkoutService } from '../services/createWorkoutService.js';


const createWorkout = createCreateWorkoutService({
  workoutRepository,
});

export const handler: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    const body = JSON.parse(
      event.body ?? '{}',
    ) as CreateWorkoutRequest;

    const userId = 'demo-user';

    const result = await createWorkout(
    userId,
    body,
    );

    return {
      statusCode: 201,
      body: JSON.stringify(result),
    };
  } catch (error) {
    console.error('createWorkoutHandler failed', error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal server error',
      }),
    };
  }
};