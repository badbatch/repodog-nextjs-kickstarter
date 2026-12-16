/** @jest-environment node */
import { afterAll, describe, expect, it } from '@jest/globals';
import { NextRequest } from 'next/server.js';
import { z } from 'zod';
import {
  createApiRouteTestSettings,
  createAuthenticatedApiRequest,
  setupApiRouteTestEnvironment,
} from '#__testUtils__/apiRouteFixtures.ts';
import { EXAMPLE_ACCESS_POLICY } from '#libs/Auth/policies.ts';

const restoreEnvironment = setupApiRouteTestEnvironment(createApiRouteTestSettings());
const { createApiHandler } = await import('./createApiHandler.ts');

afterAll(restoreEnvironment);

const getExample = createApiHandler({
  handler: (_request, _context, { validated }) => Response.json(validated),
  onValidationError: errors =>
    Response.json(
      { error: errors.some(error => error.source === 'params') ? 'Invalid ID' : 'Invalid page' },
      { status: 400 },
    ),
  policy: EXAMPLE_ACCESS_POLICY,
  validation: {
    params: z.object({ id: z.string().trim().min(1) }),
    searchParams: z.object({ page: z.coerce.number().int().positive() }),
  },
});

describe('createApiHandler', () => {
  it('When a request passes validation, then the handler receives parsed route and search parameters', async () => {
    // Arrange
    const request = await createAuthenticatedApiRequest('/api/example?page=2');

    // Act
    const response = await getExample(request, { params: Promise.resolve({ id: ' item ' }) });

    // Assert
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ params: { id: 'item' }, searchParams: { page: 2 } });
  });

  it.each([
    { error: 'Invalid ID', id: '' },
    { error: 'Invalid page', id: 'item' },
  ])('When the page is invalid and the ID is "$id", then the response reports $error', async ({ error, id }) => {
    // Arrange
    const request = await createAuthenticatedApiRequest('/api/example?page=0');

    // Act
    const response = await getExample(request, { params: Promise.resolve({ id }) });

    // Assert
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error });
  });

  it('When the request is invalid, then authentication and policy checks run before validation', async () => {
    // Arrange
    const anonymous = new NextRequest('http://localhost:3000/api/example');
    const denied = await createAuthenticatedApiRequest('/api/example', { policies: [] });

    // Act
    const unauthorized = await getExample(anonymous, {});
    const forbidden = await getExample(denied, {});

    // Assert
    expect(unauthorized.status).toBe(401);
    expect(forbidden.status).toBe(403);
  });
});
