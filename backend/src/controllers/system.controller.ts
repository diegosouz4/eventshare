import type { Request, Response } from 'express';
import { successResponse } from '../utils/handlerResponse.util';

class SystemController {
  status(req: Request, res: Response) {
    return successResponse({ res, message: "ok" });
  }
}

export const systemController = new SystemController();