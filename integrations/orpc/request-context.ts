import { getClientSession } from '@/modules/auth/actions/get-client-session';

export const createRequestContext = () => {
  let authContextPromise: ReturnType<typeof getClientSession> | undefined;

  return {
    loadAuthContext: () => {
      authContextPromise ??= getClientSession();
      return authContextPromise;
    },
  };
};

export type RequestContext = ReturnType<typeof createRequestContext>;
