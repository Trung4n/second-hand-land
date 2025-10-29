import { User } from "../models/user.model.js";
// import { signToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";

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

    await newUser.save(); // Save user to database

    return newUser;
  },
  async login({ mail, password }) {
    // YOUR CODE HERE
    const user = await User.findOne({ mail: mail });

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

    return user;
  },
  async changePassword({ userId, currentPassword, newPassword }) {
    // YOUR CODE HERE
  },
  async forgotPassword({ email }) {
    // YOUR CODE HERE
  },
};
