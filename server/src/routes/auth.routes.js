import { Router } from "express";
import {
  register,
  changePassword,
  testToken,
  logout,
  login,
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

router.post("/register", validateRegister, register);

router.post("/change-password", changePassword);

router.post("/test-token", validateToken, testToken);

router.post("/login", login);

router.post("/logout", validateToken, logout);
