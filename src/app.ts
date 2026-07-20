import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import config from "./config";
import cookieParser from "cookie-parser";
import { sendResponse } from "./utils/sendResponse";
import httpStatus from "http-status";
import { notFound } from "./middlewares/notFound";
import { globalErrorHandler } from "./middlewares/globalErrorHandler";
import { authRoutes } from "./modules/auth/auth.route";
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


app.use(notFound);
app.use(globalErrorHandler);

export default app;