import type { Response } from 'express';
import { HttpStatus } from '../utils/httpStatusCode.util';

export interface SuccessResponseTypes<T> {
  res: Response;
  message: string;
  data?: T;
  statusCode?: HttpStatus;
}

export interface ErrorResponseTypes {
  res: Response;
  message: string;
  details?: any;
  statusCode?: HttpStatus;
}