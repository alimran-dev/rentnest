import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import config from "./config";
import cookieParser from "cookie-parser";
import { sendResponse } from "./utils/sendResponse";
import httpStatus from "http-status";
import { notFound } from "./middlewares/notFound";
import { globalErrorHandler } from "./middlewares/globalErrorHandler";
import { authRoutes } from "./modules/auth/auth.route";
import { landlordRoutes } from "./modules/landlord/landlord.route";
import { categoryRoutes } from "./modules/categories/category.route";
const app: Application = express();

app.use(cors({
  origin: config.client_url,
  credentials: true,
}))

app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser());

app.get("/",(req: Request,res: Response)=>{
  sendResponse(res,{
    success: true,
    statusCode: httpStatus.OK,
    message: "Server is running"
  })
})


app.use("/api/auth", authRoutes);
app.use("/api/landlord", landlordRoutes);
app.use("/api/category", categoryRoutes);


app.use(notFound);
app.use(globalErrorHandler);

export default app;