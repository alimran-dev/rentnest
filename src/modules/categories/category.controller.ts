import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { categoryServices } from "./category.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

const createNewCategory = catchAsync(async (req:Request, res: Response)=>{
  const result = await categoryServices.createNewCategoryIntoDB(req.body);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: "New category created successfully",
    data: result,
  })
})


export const categoryController = {
  createNewCategory,
}