import { Router } from "express";
import { landlordControllers } from "./landlord.controller";
import { auth } from "../../middlewares/auth";

const router = Router();


router.post("/properties", auth("LANDLORD"), landlordControllers.addNewProperty)


export const landlordRoutes = router;