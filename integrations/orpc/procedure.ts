import { os } from '@orpc/server';
import { middleware_db } from './middleware/db';
import { middleware_adminAuth, middleware_auth } from './middleware/auth';
import type { RequestContext } from './request-context';

const procedure_base = os.$context<RequestContext>().use(middleware_db);

export const procedure_public = procedure_base;
export const procedure_protected = procedure_base.use(middleware_auth);
export const procedure_admin = procedure_base.use(middleware_adminAuth);
