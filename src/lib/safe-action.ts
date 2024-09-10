'use server';

import {
  createSafeActionClient,
  DEFAULT_SERVER_ERROR_MESSAGE,
} from 'next-safe-action';
import { cookies } from 'next/headers';
import { z } from 'zod';

class ActionError extends Error {}

export const actionClient = createSafeActionClient({
  handleServerError(e) {
    console.error('Action error:', e.message);

    if (e instanceof ActionError) {
      return e.message;
    }

    return DEFAULT_SERVER_ERROR_MESSAGE;
  },
  defineMetadataSchema() {
    return z.object({
      actionName: z.string(),
    });
  },
  // Define logging middleware.
}).use(async ({ next, clientInput, metadata }) => {
  console.log('LOGGING MIDDLEWARE');

  const startTime = performance.now();

  const result = await next();

  const endTime = performance.now();

  console.log('Result ->', result);
  console.log('Client input ->', clientInput);
  console.log('Metadata ->', metadata);
  console.log('Action execution took', endTime - startTime, 'ms');

  return result;
});

export const authActionClient = actionClient.use(async ({ next }) => {
  const session = cookies().get('operational_dashboard_access_token')?.value;

  if (!session) {
    throw new Error('Session not found!');
  }

  return await next();
});
