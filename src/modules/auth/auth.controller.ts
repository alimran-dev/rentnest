import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { authServices } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

const registerUser = catchAsync(async (req: Request,res: Response)=>{
  const result = await authServices.registerUserIntoDB(req.body);
  sendResponse(res,{
    success: true,
    message: "User created successfully",
    statusCode: httpStatus.CREATED,
    data: result
  })
})


export const authControllers = {
  registerUser
}