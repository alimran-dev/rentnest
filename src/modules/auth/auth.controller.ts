import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { authServices } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";
import type { JwtPayload } from "jsonwebtoken";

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


const refreshToken = catchAsync(async(req: Request, res: Response)=>{
  const authorizationHeader = req.headers.authorization;
  const refreshToken = req.cookies['refresh-token'] || authorizationHeader?.split(" ")[1] || authorizationHeader;

  const accessToken = await authServices.refreshToken(refreshToken);

  res.cookie("access-token", accessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "none",
    maxAge: 1000 * 60 * 60 * 24,
  });
  sendResponse(res,{
    success: true, 
    statusCode: httpStatus.OK,
    message: "User token refreshed successfully",
    data: {accessToken}
  })
})


const getUserProfile = catchAsync( async (req: Request, res: Response)=>{
  const result = await authServices.getUserProfileFromDB(req.user as JwtPayload);
  sendResponse(res,{
    success: true,
    statusCode: httpStatus.OK,
    message: "User profile retrived successfully.",
    data: result,
  })
})

export const authControllers = {
  registerUser,
  loginUser,
  refreshToken,
  getUserProfile
}