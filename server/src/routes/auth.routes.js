import { Router } from "express";
import { register, changePassword } from "../controllers/auth.controller.js";

export const router = Router();

// DEFINE ROUTES HERE
// router post /register
// router post /login
// router post /change-password
// router post /forgot-password
// Example:
// router.post("/register", <middleware> ,register);

//-----------------TranGiaKiet------------------//
// Complete register route
router.post("/register", register);

// Complete change-password route
router.post("/change-password", changePassword);
//----------------------------------------------//
