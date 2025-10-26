<<<<<<< HEAD
import { User } from "../models/user.model.js";
import { signToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";

export const authService = {
  async register({ email, password }) {
    const mail = email; // Fix variable name to match user defined in user model

    // Check if user already exists
    const existingUser = await User.findOne({ mail });
    if (existingUser) {
      throw new AppError("This emial has already been used", 400);
    }

    // Create new user
    const newUser = new User({
      mail,
      password: password,
    });

    await newUser.save(); // Save user to database
    return newUser;
  },
  async login({ email, password }) {
    // YOUR CODE HERE
  },
  async changePassword({ userId, currentPassword, newPassword }) {
    // YOUR CODE HERE
  },
  async forgotPassword({ email }) {
    // YOUR CODE HERE
    //-----------------TranGiaKiet------------------//
    //----------------------------------------------//
  },
};
=======
import { User } from "../models/user.model.js";
import { signToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";

export const authService = {
  async register({ email, password }) {
    // YOUR CODE HERE
  },
  async login({ email, password }) {
    // YOUR CODE HERE
  },
  async changePassword({ userId, currentPassword, newPassword }) {
    // YOUR CODE HERE
  },
  async forgotPassword({ email }) {
    // YOUR CODE HERE
  },
};
>>>>>>> e84db43a603d399231707a80f797671c209922de
