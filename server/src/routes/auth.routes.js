import { Router } from "express";
import {
  register,
  changePassword,
  refreshToken,
  testToken,
  logout,
} from "../controllers/auth.controller.js";
import { validateRegister, validateToken } from "../middlewares/auth.middleware.js";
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

router.post("/refresh-token", refreshToken);

router.post("/test-token", validateToken, testToken);

router.post("/logout", validateToken, logout);
