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


const loginUser = catchAsync(async (req: Request, res: Response)=>{
  const {accessToken, refreshToken} = await authServices.loginUserFromDB(req.body);

  res.cookie("access-token",accessToken,{
    httpOnly: true,
    sameSite: "none",
    secure: false,
    maxAge: 1000 * 60 * 60 * 24,
  })
  res.cookie("refresh-token",refreshToken,{
    httpOnly: true,
    sameSite: "none",
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 * 7,
  })

  sendResponse(res,{
    success: true,
    statusCode: httpStatus.OK,
    message: "User logged in successfully",
    data: {accessToken, refreshToken}
  })
})


export const authControllers = {
  registerUser,
  loginUser
}