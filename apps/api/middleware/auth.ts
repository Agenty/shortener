import { MiddlewareHandler } from 'hono';
import {
  getUserByApiKeyId,
  getUserById,
  passwordResetClaim,
} from '../services/auth.service';
import { HTTPException } from 'hono/http-exception';
import { AuthUser, toAuthResponse } from '../models/auth-user';
import { verify } from 'hono/jwt';

export const jwtAuth = (): MiddlewareHandler => {
  return async (ctx, next) => {
    const { path } = ctx.req;
    if (path.includes('/v1/')) {
      const headerToken = ctx.req.header('Authorization');
      if (!headerToken) {
        throw new HTTPException(401, { message: `Unauthorized` });
      }
      const bearerToken = headerToken.split(' ').pop();
      let payload: Record<string, any>;
      try {
        payload = await verify(bearerToken, ctx.env.JWT_SECRET, 'HS256');
      } catch (err) {
        throw new HTTPException(401, { message: `Unauthorized` });
      }
      // Single purpose tokens (password reset, email identify) never work as a session
      if (!payload || payload.purpose) {
        throw new HTTPException(401, { message: `Unauthorized` });
      }
      let authUser: AuthUser;
      if (payload.account_id) {
        const { user_id, account_id } = payload as any;
        authUser = await getUserById(ctx.env, user_id, account_id);
        // Signed in before the password was last reset. Tokens from before
        // `res` existed have none and run out within 15 days
        if (
          authUser &&
          typeof payload.res === 'number' &&
          payload.res < passwordResetClaim(authUser)
        ) {
          throw new HTTPException(401, {
            message: 'Your password was changed, please sign in again',
          });
        }
      } else if (payload.key_id) {
        const { key_id } = payload as any;
        authUser = await getUserByApiKeyId(ctx.env, key_id);
      }

      if (!authUser) {
        throw new HTTPException(401, { message: `Unauthorized` });
      }

      // `path` is what the router matches, percent-decoded. The raw url can
      // hide it (/v1/%61dmin) or fake it (?next=/otp), so never check the url
      if (path.startsWith('/v1/admin') && !authUser.level) {
        throw new HTTPException(401, { message: `Unauthorized` });
      }

      // Email not verified, 428 lets the app redirect to onboarding
      if (!authUser.is_verified && !path.startsWith('/v1/otp')) {
        throw new HTTPException(428, {
          message: 'Email not verified',
        });
      }

      const user = toAuthResponse(authUser);
      // Keys created on a paid plan stop working when the plan has no API access
      if (payload.key_id && !user.api_access) {
        throw new HTTPException(402, {
          message: `The ${user.plan} plan doesn't have API access, please upgrade`,
        });
      }
      ctx.req['user'] = user;
    }

    //console.log('u', ctx.req['user']);
    await next();
  };
};
