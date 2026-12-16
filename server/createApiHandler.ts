import { withLogger } from '@next-box/logging/server';
import { type RouteContext, type Validation, createHandlerFactory } from '@next-box/route-handler';
import { type NextRequest } from 'next/server.js';
import { withApiClient } from '#libs/ApiClient/withApiClient.ts';
import { withAuth } from '#server/middleware/withAuth.ts';
import { withCorrelationId } from '#server/middleware/withCorrelationId.ts';
import { withPolicy } from '#server/middleware/withPolicy.ts';
import { withRequestId } from '#server/middleware/withRequestId.ts';

const handlerFactory = createHandlerFactory({
  middleware: [withRequestId, withCorrelationId, withLogger, withAuth],
});

type RouteMiddleware = [ReturnType<typeof withPolicy>, typeof withApiClient];

export const createApiHandler = <
  TParams extends object = Record<string, string>,
  const TValidation extends Validation = Validation,
>({
  policy,
  ...options
}: Pick<
  Parameters<typeof handlerFactory<TParams, RouteMiddleware, TValidation>>[0],
  'handler' | 'onValidationError' | 'preserveRequestBody' | 'validation'
> & { policy?: string }) => {
  const handler = handlerFactory<TParams, RouteMiddleware, TValidation>({
    ...options,
    middleware: [withPolicy(policy), withApiClient],
    validationOrder: 'afterMiddleware',
  });

  return (request: NextRequest, routeContext: RouteContext<TParams>): Promise<Response> =>
    handler(request, routeContext, {});
};
