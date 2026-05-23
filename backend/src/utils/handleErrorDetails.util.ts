import { HttpError } from "./httpError.util";
import { HTTP_STATUS } from "./httpStatusCode.util";

export const handleErrorDetails = (err: unknown) => {
  if (err instanceof HttpError) return { message: err.message, statusCode: err.statusCode }
  if (err instanceof Error) return { message: err.message, statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR };
  return { message: 'Unexpected error.', statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR };
}