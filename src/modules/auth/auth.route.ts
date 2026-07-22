import { Router } from "express";
import { authControllers } from "./auth.controller";
import { auth } from "../../middlewares/auth";

const router = Router();


router.get("/me", auth("ADMIN","LANDLORD","TENANT"), authControllers.getUserProfile)
router.post("/register", authControllers.registerUser);
router.post("/login", authControllers.loginUser);
router.post("/refresh-token", authControllers.refreshToken);

export const authRoutes = router;