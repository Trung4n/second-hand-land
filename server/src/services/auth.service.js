import { User } from "../models/user.model.js";
import { signToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";

import validator from "validator";

//*---------------------Added Functional Functions------------------------*//
function validatePasswordStrict(password) {
  // Minimum 8 characters
  if (
    !validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 0,
      minUppercase: 0,
      minNumbers: 0,
      minSymbols: 0,
    })
  ) {
    return false;
  }
  // Avoid spaces and non-ASCII characters (icon, emojis,...)
  const re = /^[a-zA-Z0-9!@#$%^&*()_+\-={}[\]:;"'<>,.?/\\|`~]{8,}$/;
  return re.test(password);
}

function validateEmailStrict(email) {
  // Ensure email contains only ASCII characters following format
  // avoid (icon, emojis,...)
  return validator.isEmail(email) && /^[\x00-\x7F]+$/.test(email);
}
//*------------------------------------------------------------------------//

export const authService = {
  async register({ email, password }) {
    const mail = email; // Fix variable name to match user defined in user model

    // Check if user already exists
    const existingUser = await User.findOne({ mail });
    if (existingUser) {
      throw new AppError("This emial has already been used", 400);
    }

    // Check for valid email, password
    if (!validateEmailStrict(mail)) {
      throw new AppError("Invalid email format", 400);
    } else if (!validatePasswordStrict(password)) {
      throw new AppError(
        "Password must be at least 8 characters long and contain only ASCII characters",
        400
      );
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
