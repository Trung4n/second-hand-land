import { asyncHandler } from "../utils/asyncHandler.js";
import { authService } from "../services/auth.service.js";
import { env } from "../config/env.js";

export const register = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.register({ email, password });
  res.status(201).json({
    status: "Register Successfully",
    "created-user": user,
  });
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
