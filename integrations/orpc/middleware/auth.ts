import { ORPCError, os } from '@orpc/server';
import { UserRoles } from '@/modules/auth/types/user-role';
import type { RequestContext } from '../request-context';

export const middleware_auth = os
  .$context<RequestContext>()
  .middleware(async ({ context, next }) => {
    const [authError, auth] = await context.loadAuthContext();

    if (authError)
      throw new ORPCError('UNAUTHORIZED', { message: authError.message });

    return next({
      context: {
        ...context,
        auth,
      },
    });
  });

export const middleware_adminAuth = os
  .$context<RequestContext>()
  .middleware(async ({ context, next }) => {
    const [authErr, auth] = await context.loadAuthContext();

    if (authErr) throw new ORPCError('FORBIDDEN', { message: authErr.message });

    if (auth.role !== UserRoles.Admin)
      throw new ORPCError('FORBIDDEN', {
        message: 'This action requires an admin account',
      });

    return next({
      context: {
        ...context,
        auth,
      },
    });
  });
