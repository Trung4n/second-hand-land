import { User } from "../models/user.model.js";
// import { signToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";

import { signAccessToken, signRefreshToken } from "../utils/jwt.js";

export const authService = {
  async register({ mail, password }) {
    // Check if user already exists
    const existingUser = await User.findOne({ mail });
    if (existingUser) {
      throw new AppError("Email already in use", 400);
    }

    // Create new user
    const newUser = new User({
      mail,
      password: password,
    });

    // Save user to database

    await newUser.save();
    return newUser;
  },
  async login({ email, password }) {
    // YOUR CODE HERE
    const user = await User.findOne({ mail: email });
    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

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

    return user;
  },
  async changePassword({ userId, currentPassword, newPassword }) {
    // YOUR CODE HERE
  },
  async forgotPassword({ email }) {
    // YOUR CODE HERE
  },
  async refreshToken({ token }) {
    // YOUR CODE HERE
  },
  async testToken() {
    // YOUR CODE HERE
    return "Valid Token";
  },
};
