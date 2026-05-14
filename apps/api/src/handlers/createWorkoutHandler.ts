import type { APIGatewayProxyHandlerV2 } from 'aws-lambda';

import type { CreateWorkoutRequest } from '@fitness-ai/shared';

import { workoutRepository } from '../repositories/workoutRepository.js';
import { createCreateWorkoutService } from '../services/createWorkoutService.js';
import { createWorkoutRequestSchema } from '../validators/workoutValidator.js';

import { logger } from '../lib/logger.js';
import { jsonResponse } from '../lib/http.js';
import crypto from 'node:crypto';
import { ZodError } from 'zod';

const createWorkout = createCreateWorkoutService({
    workoutRepository,
    idGenerator: () => crypto.randomUUID(),
    clock: () => new Date().toISOString(),
});

export const handler: APIGatewayProxyHandlerV2 = async (event) => {
    try {

        const parsedBody = JSON.parse(event.body ?? '{}');
        const body = createWorkoutRequestSchema.parse(parsedBody);

        const userId = 'demo-user';

        const result = await createWorkout(
            userId,
            body,
        );

        return jsonResponse(201, result);
    } catch (error) {

        logger.error('createWorkoutHandler failed', {
            error,
        });

        if (error instanceof ZodError) {
            return jsonResponse(400, {
                message: 'Invalid request body',
                issues: error.issues,
            });
        }
        return jsonResponse(500, {
            message: 'Internal server error',
        });
    }
};