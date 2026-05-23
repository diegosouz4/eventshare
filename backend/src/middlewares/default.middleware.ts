import type { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from '../utils/httpStatusCode.util';
import { errorResponse } from '../utils/handlerResponse.util';

class DefaultMiddleware {
  setHelmet() {
    return (req: Request, res: Response, next: NextFunction) => {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      res.setHeader('X-Content-Type-Options', 'nosniff');

      res.removeHeader('X-Powered-By');
      res.removeHeader('Server');
      res.removeHeader('ETag');

      next();
    }
  }

  handle404() {
    return (req: Request, res: Response, next: NextFunction) => {
      return errorResponse({res, statusCode: HTTP_STATUS.NOT_FOUND, message: "Sorry, can't find that"});
    }
  }
}

export const defaultMiddleware = new DefaultMiddleware();