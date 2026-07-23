import { prisma } from "../../lib/prisma";
import type { IaddNewPropertyPayload } from "./landlord.interface"

const addNewPropertyIntoDB = async(payload: IaddNewPropertyPayload, email: string)=>{
  const {title, description, location, city, categoryId, price, bedrooms, bathrooms, sizeSqft, amenities, images}=payload;

  const user = await prisma.user.findUnique({
    where: {
      email
    },
    omit: {
      password: true,
    }
  })



  const result = await prisma.property.create({
    data: {
      title,
      description,
      location,
      city,
      categoryId,
      price,
      bedrooms,
      bathrooms,
      sizeSqft,
      amenities,
      images,
      landlordId: user?.id,
    }
  })

  return result;
}


export const landlordServices = {
  addNewPropertyIntoDB,
}