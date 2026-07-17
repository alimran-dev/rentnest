import type { Response } from "express";

interface IMeta{
  page: number;
  limit: number;
  total: number;
}

interface ISendResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  meta?: IMeta;
}

export const sendResponse=<T>(res: Response, payload: ISendResponse<T>)=>{
  return res.status(payload.statusCode).json({
    success: payload.success,
    statusCode: payload.statusCode,
    message: payload.message,
    data: payload.data,
    meta: payload.meta
  })
}