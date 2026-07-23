import { prisma } from "../../lib/prisma";
import type { ICreateNewCategoryPayload } from "./category.interface"

const createNewCategoryIntoDB = async (payload: ICreateNewCategoryPayload)=>{
  const {name, description} = payload;

  console.log(payload);

  const result = await prisma.category.create({
    data: {
      name,
      description
    }
  })

  return result;
}

export const categoryServices = {
  createNewCategoryIntoDB,
}