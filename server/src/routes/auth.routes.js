import { Router } from "express";
import { register, changePassword } from "../controllers/auth.controller.js";
import { validateRegister } from "../middlewares/auth.middleware.js";
export const router = Router();

// DEFINE ROUTES HERE
// router post /register
// router post /login
// router post /change-password
// router post /forgot-password
// Example:
// router.post("/register", <middleware> ,register);

// Complete register route
router.post("/register", validateRegister, register);

// Complete change-password route
router.post("/change-password", changePassword);

