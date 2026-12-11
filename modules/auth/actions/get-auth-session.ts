import { procedure_public } from '@/integrations/orpc/procedure';
import { createRequestContext } from '@/integrations/orpc/request-context';
import { getClientSession } from './get-client-session';

export const orpc_getAuthSession = procedure_public
  .route({ method: 'GET' })
  .handler(() => getClientSession())
  .callable({ context: () => createRequestContext() });
