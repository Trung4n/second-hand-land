import { asyncHandler } from "../utils/asyncHandler.js";
import { authService } from "../services/auth.service.js";
import { env } from "../config/env.js";

export const register = asyncHandler(async (req, res) => {
  try {
    const { email, password } = req.body; // Extract email and password from body
    const user = await authService.register({ email, password });
    res.status(201).json({
      status: "Register Succesfully",
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
});

export const login = asyncHandler(async (req, res) => {
  // YOUR CODE HERE
});

export const changePassword = asyncHandler(async (req, res) => {
  // YOUR CODE HERE
});

export const forgotPassword = asyncHandler(async (req, res) => {
  // YOUR CODE HERE
  //-----------------TranGiaKiet------------------//
  //----------------------------------------------//
});
