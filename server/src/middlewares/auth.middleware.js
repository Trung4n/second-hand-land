// import e from "express";
import {
  verifyAccessToken,
  verifyToken,
  verifyRefreshToken,
  signAccessToken,
} from "../utils/jwt.js";
import validator from "validator";

export const requireAuth = (req, res, next) => {
  const cookie = req.cookies.token;
  if (!cookie) {
    return res.status(401).json({ message: "Missing token" });
  }
  const payload = verifyToken(cookie);
  if (!payload) {
    return res.status(401).json({ message: "Invalid token" });
  }
  req.user = payload;

  next();
};

export const validateRegister = (req, res, next) => {
  console.log(req.body);
  const { mail, password } = req.body;

  // Ensure req.body passed values correctly (contain values)
  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  // Ensure mail is a string, avoid payload Json inputs error
  if (typeof mail !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Invalid email format" });
  }

  const email = mail ? mail.trim() : "";
  const pwd = password ? password.trim() : "";

  // Email and Password are required
  if (!email || !pwd) {
    console.log("Missing email or password");
    return res.status(400).json({ message: "Email and password are required" });
  }
  // Validate email format, Avoiding non-ASCII characters
  if (!(validator.isEmail(email) && /^[\x00-\x7F]+$/.test(email))) {
    if (email.length > 50) {
      return res.status(400).json({ message: "Email is too long" });
    }
    return res.status(400).json({ message: "Invalid email format" });
  } else if (
    !validator.isStrongPassword(pwd, {
      minLength: 6,
      minLowercase: 0,
      minUppercase: 0,
      minNumbers: 0,
      minSymbols: 0,
    })
  ) {
    return res.status(400).json({ message: "Password must be at least 6 characters long" });
  } else if (pwd.length > 30) {
    return res.status(400).json({ message: "Password is too long" });
  } else if (!/^[\x00-\x7F]+$/.test(password)) {
    return res.status(400).json({ message: "Password contains invalid characters" });
  }

  req.body.mail = email;
  req.body.password = pwd;

  next();
};

export const validateToken = (req, res, next) => {
  const accessToken = req.cookies.accessToken;
  const refreshToken = req.cookies.refreshToken;

  // Check if Refresh Token is present
  // Avoid spam requests without tokens
  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token expired. Please log in again." });
  }

  // Check and Issued new Access Token if needed
  try {
    // Access Token is still valid
    const Access_decoded = verifyAccessToken(accessToken);
    req.user = Access_decoded;
    console.log(Access_decoded.exp, Date.now() / 1000);
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      // Access Token expired, check Refresh Token
      console.log("Access Token expired, checking Refresh Token");
      try {
        // Verify the refresh token
        const Refresh_decoded = verifyRefreshToken(refreshToken);
        req.user = Refresh_decoded;

        // refresh token is still valid, generate new access token
        const newAccessToken = signAccessToken({
          email: Refresh_decoded.email,
        });

        // Set new access token in HttpOnly cookie
        res.cookie("accessToken", newAccessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
        });
        console.log("New access token issued");
        next();
      } catch (err) {
        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");
        // Specify TokenExpiredError
        if (err.name === "TokenExpiredError") {
          return res.status(403).json({
            message: "Refresh token expired. Please log in again.",
          });
        }
        return res.status(403).json({
          message: "Invalid refresh token. Unauthorized access!",
        });
      }
    }
  }
};
