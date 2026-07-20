import bcrypt from "bcryptjs";
import type { IRegisterUserPayload } from "./auth.interface";
import config from "../../config";
import { prisma } from "../../lib/prisma";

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


export const authServices = {
  registerUserIntoDB
}