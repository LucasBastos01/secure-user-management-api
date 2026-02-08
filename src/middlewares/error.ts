import { NextFunction, Request, Response } from "express";
import { ApiError } from "../helpers/api-errors";

export const errorMiddleware = (
  error: Error & Partial<ApiError>,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = error.statusCode ?? 500;
  const message =
    error.message ||
    "An unexpected error has occurred. Please try again later.";

  const responseBody: Record<string, any> = {
    error: true,
    message,
    statusCode,
  };

  if (error.errors && error.errors.length > 0) {
    responseBody.errors = error.errors;
  }

  console.error("Erro na requisição: ", error);
  return res.status(statusCode).json(responseBody);
};
