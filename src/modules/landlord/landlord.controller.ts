import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import type { JwtPayload } from "jsonwebtoken";
import { landlordServices } from "./landlord.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

const addNewProperty = catchAsync(async (req: Request, res: Response)=>{
  const {email}=req.user as JwtPayload;
  const result = await landlordServices.addNewPropertyIntoDB(req.body, email);
  sendResponse(res,{
    success: true,
    statusCode: httpStatus.OK,
    message: "New property added successfully.",
    data: result
  })
})


export const landlordControllers = {
  addNewProperty,
}