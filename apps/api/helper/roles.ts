import { HTTPException } from 'hono/http-exception';
import { AuthUser, RoleType } from '../models/auth-user';

/**
 * Who may do what inside an account. Members work with links, projects,
 * domains and analytics. The account itself (its details, billing, deleting
 * it) belongs to the Owner and Admins, deleting it to the Owner only.
 */

type Actor = Pick<AuthUser, 'role'> | null | undefined;

export const isOwner = (authUser: Actor) => authUser?.role === RoleType.Owner;

/** The Owner and Admins */
export const isManager = (authUser: Actor) =>
  authUser?.role === RoleType.Owner || authUser?.role === RoleType.Admin;

/** e.g. `requireManager(authUser, 'manage billing')` */
export const requireManager = (authUser: Actor, action: string) => {
  if (!isManager(authUser)) {
    throw new HTTPException(403, {
      message: `Only the account owner or an admin can ${action}`,
    });
  }
};

export const requireOwner = (authUser: Actor, action: string) => {
  if (!isOwner(authUser)) {
    throw new HTTPException(403, {
      message: `Only the account owner can ${action}`,
    });
  }
};
