import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken"

const createToken = async (payload: JwtPayload, secret: string, expiresIn: string)=>{
  const token = jwt.sign(payload,secret,{
    expiresIn
  } as SignOptions)

  return token;
}

const verifyToken = (token: string, secret: string) =>{
  try {
    const decoded = jwt.verify(token,secret);
    return {success: true, data: decoded}
  } catch (error: any) {
    console.log("JWT token verify error: ", error);
    return {success: false, error: error.message}
  }
}
export const jwtUtils = {
  createToken,
  verifyToken
}