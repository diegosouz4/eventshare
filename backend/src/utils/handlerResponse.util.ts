import { ErrorResponseTypes, SuccessResponseTypes } from '../types/controllerResponse.type';
import { HTTP_STATUS } from './httpStatusCode.util';

export const successResponse = <T>({ message, res, data, statusCode = HTTP_STATUS.OK }: SuccessResponseTypes<T>) => {
  return res.status(statusCode).json({ timestamp: new Date().toISOString(), success: true, message, data });
}

export const errorResponse = ({ message, res, details, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR }: ErrorResponseTypes) => {
  return res.status(statusCode).json({ timestamp: new Date().toISOString(), success: false, message, details });
}