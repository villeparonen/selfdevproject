import type {
    APIGatewayProxyEventV2,
    APIGatewayProxyResultV2,
    Context,
} from 'aws-lambda';
import { describe, expect, it } from 'vitest';

import { handler } from '../handlers/createWorkoutHandler.js';

const createApiGatewayEvent = (
    body: unknown,
): APIGatewayProxyEventV2 => {
    return {
        version: '2.0',
        routeKey: 'POST /workouts',
        rawPath: '/workouts',
        rawQueryString: '',
        headers: {},
        requestContext: {
            accountId: 'test-account',
            apiId: 'test-api',
            domainName: 'localhost',
            domainPrefix: 'localhost',
            http: {
                method: 'POST',
                path: '/workouts',
                protocol: 'HTTP/1.1',
                sourceIp: '127.0.0.1',
                userAgent: 'vitest',
            },
            requestId: 'test-request',
            routeKey: 'POST /workouts',
            stage: '$default',
            time: '12/May/2026:12:00:00 +0000',
            timeEpoch: 1778587200000,
        },
        isBase64Encoded: false,
        body: JSON.stringify(body),
    };
};

const context = {} as Context;

describe('createWorkoutHandler', () => {
    it('returns 400 when request body is invalid', async () => {
        const result = await handler(
            createApiGatewayEvent({}),
            context,
            () => undefined,
        );

        const response = result as APIGatewayProxyResultV2;

        if (typeof response === 'string') {
            throw new Error('Expected object response, got string');
        }

        expect(response.statusCode).toBe(400);

        const body = JSON.parse(response.body ?? '{}') as {
            message: string;
        };

        expect(body.message).toBe('Invalid request body');
    });
});