import { Response } from "express";

const isEmptyData = (data: any) =>
  data === null ||
  data === undefined ||
  (Array.isArray(data) && data.length === 0) ||
  (typeof data === "object" &&
    !Array.isArray(data) &&
    Object.keys(data).length === 0);

export const successResponse = (res: Response, message: string, data?: any) => {
  if (isEmptyData(data)) {
    return res.status(204).send();
  }

  return res.status(200).json({
    error: false,
    message,
    data,
  });
};

export const successCreate = (res: Response, message: string, data?: any) => {
  if (isEmptyData(data)) {
    return res.status(204).send();
  }

  return res.status(201).json({
    error: false,
    message,
    data,
  });
};
