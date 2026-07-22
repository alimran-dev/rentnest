import bcrypt from "bcryptjs";
import type { ILoginUserPayload, IRegisterUserPayload } from "./auth.interface";
import config from "../../config";
import { prisma } from "../../lib/prisma";
import { jwtUtils } from "../../utils/jwt";
import type { JwtPayload } from "jsonwebtoken";

const registerUserIntoDB = async (payload: IRegisterUserPayload)=>{
  const {email, name, password, phone, role} = payload;
  const passwordHashed =await bcrypt.hash(password, Number(config.bcrypt_salt_round));
  if(role==="admin" || role==="ADMIN"){
    throw new Error("Not permitted to create admin user");
  }
  const isExistUser = await prisma.user.findUnique({
    where: {
      email
    }
  })
  if(isExistUser){
    throw new Error("User with this email already exist");
  }
  const result = await prisma.user.create({
    data: {
      email,
      name,
      password: passwordHashed,
      phone,
      role: role?.toUpperCase()==="LANDLORD"?"LANDLORD":"TENANT",
    }
  })

  return result;
}

const loginUserFromDB = async (payload:ILoginUserPayload)=>{
  const {email, password} =  payload;
  const user = await prisma.user.findUnique({
    where: {
      email
    }
  })

  if(!user){
    throw new Error("User does not exist");
  }

  const isMatchedPass = await bcrypt.compare(password, user.password);
  if(!isMatchedPass){
    throw new Error("Invalid Credentials");
  }
  const jwtPayload = {
    email,
    name: user.name,
    role: user.role,
    status: user.status
  }
  const accessToken = await jwtUtils.createToken(jwtPayload, config.jwt_access_token_secret, config.jwt_access_expires_in);

  const refreshToken = await jwtUtils.createToken(jwtPayload, config.jwt_refresh_token_secret, config.jwt_refresh_expires_in);

  return {accessToken, refreshToken}
}

const refreshToken = async (token: string)=>{
  if(!token){
    throw new Error("You do not provided access token");
  }

  const {success, data, error} = jwtUtils.verifyToken(token, config.jwt_refresh_token_secret);
  if(!success){
    throw new Error(error);
  }
  const {email} = data as JwtPayload;
  const user = await prisma.user.findUnique({
    where: {
      email
    }
  })
  const jwtPayload = {
    email,
    name: user?.name,
    role: user?.role,
    status: user?.status,
  }
  const accessToken = jwtUtils.createToken(jwtPayload,config.jwt_access_token_secret, config.jwt_access_expires_in);

  return accessToken;
}

const getUserProfileFromDB = async (user: JwtPayload)=>{
  const {email, name, id, role}=user;
  const result = await prisma.user.findUnique({
    where: {
      email
    },
    omit:{
      password: true,
    }
  })

  return result;
}
export const authServices = {
  registerUserIntoDB,
  loginUserFromDB,
  refreshToken,
  getUserProfileFromDB
}