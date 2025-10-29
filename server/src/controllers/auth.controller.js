import { asyncHandler } from "../utils/asyncHandler.js";
import { authService } from "../services/auth.service.js";
import { env } from "../config/env.js";

import { signAccessToken, signRefreshToken } from "../utils/jwt.js";

export const register = asyncHandler(async (req, res) => {
  const { mail, password } = req.body;
  const user = await authService.register({ mail, password });

  // Auto-login mechanism, Cookie is generated upon registration
  const refreshToken = signRefreshToken({ mail: user.mail }); // Generate Refresh Token
  const accessToken = signAccessToken({ mail: user.mail }); // Generate Access Token

  // Generate Acces Token and set it in HttpOnly cookie
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    // maxAge: 1 * 30 * 1000,
  });

  // Generate Refresh Token and set it in HttpOnly cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    // maxAge: 1.5 * 60 * 1000,
  });

  const returnUser = {
    mail: user.mail,
  };

  res.status(201).json({
    message: "Register Successfully",
    user: returnUser,
  });
});

export const login = asyncHandler(async (req, res) => {
  // YOUR CODE HERE
  const { mail, password } = req.body;
  const user = await authService.login({ mail, password });

  const accessToken = signAccessToken({ id: user._id, mail: user.mail }); // Generate Access Token
  const refreshToken = signRefreshToken({ id: user._id, mail: user.mail }); // Generate Refresh Token

  // Generate Acces Token and set it in HttpOnly cookie
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    // maxAge: 1 * 60 * 1000,
  });

  // Generate Refresh Token and set it in HttpOnly cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    // maxAge: 2 * 60 * 1000,
  });

  res.status(200).json({
    message: "Login Successfully",
    user: user,
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  // YOUR CODE HERE
});

export const forgotPassword = asyncHandler(async (req, res) => {
  // YOUR CODE HERE
  // const { email } = req.body;
  // await authService.forgotPassword({ email });
});

export const testToken = asyncHandler(async (req, res) => {
  const Res = await authService.testToken();
  res.status(200).json({
    message: Res,
  });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.status(200).json({ message: "Logged out successfully" });
});
