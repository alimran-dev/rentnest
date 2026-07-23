import type { NextFunction, Request, Response } from "express";
import type { Role } from "../../prisma/generated/prisma/enums";
import { catchAsync } from "../utils/catchAsync";
import { jwtUtils } from "../utils/jwt";
import config from "../config";
import type { JwtPayload } from "jsonwebtoken";
import { prisma } from "../lib/prisma";


declare global{
  namespace Express {
    interface Request{
      user?: {
        email: string;
        name: string;
        status: string;
        role: Role;
      }
    }
  }
}

export const auth = (...requiredRoles:Role[]) =>{
  return catchAsync(async (req: Request, res: Response, next: NextFunction)=>{
    const token = req.cookies['access-token'] ? req.cookies['access-token']: req.headers.authorization?.startsWith("Bearer") ? req.headers.authorization.split(" ")[1] : req.headers.authorization;

    if(!token){
      throw new Error("You are not logged in. Please login to access this resource.");
    }

    const {success, data, error} = jwtUtils.verifyToken(token,config.jwt_access_token_secret);

    if(!success){
      throw new Error(error);
    }

    const {email, name, status, role} = data as JwtPayload;

    if(requiredRoles.length && !requiredRoles.includes(role)){
      throw new Error("Forbidden. You don't have access to this resource.")
    }

    const user = await prisma.user.findUnique({
      where: {
        email
      },
      omit: {
        password: true,
      }
    })

    if(!user){
      throw new Error("User not found. Please login again.");
    }

    if(user.status==="BANNED"){
      throw new Error("Your account has been blocked. Please contact support.")
    }

    req.user={
      email,
      name,
      status,
      role
    }

    next();
  })
}