import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

// /**
//  * Signs a JWT token with the provided payload and expiration time.
//  * @param {Object} payload - The payload to sign.
//  * @param {string} [expiresIn='1h'] - The expiration time for the token.
//  * @returns {string} The signed JWT token.
//  */

// export function signToken(payload, expiresIn = "1h") {
//   return jwt.sign(payload, env.JWT_SECRET, { expiresIn });
// }

/**
 * Verifies a JWT token and returns the decoded payload.
 * @param {string} token - The JWT token to verify.
 * @returns {Object|null} The decoded payload if valid, or null if invalid.
 */

export function verifyToken(token) {
  // try {
  return jwt.verify(token, env.JWT_SECRET);
  // } catch (err) {
  //   return null;
  // }
}

/**
 * Signs JWT tokens and returns JWT token as a string.
 * @param {Object} payload - Including User Information.
 * @param {String} JWT_REFRESH_SECRET - Secret String for Refresh Authenticating.
 * @param {String} JWT_SECRET - Secret String for Access Authenticating.
 * @returns {string} The signed refresh JWT token as a string.
 */

export function signToken(payload, expiresIn = "1h") {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn });
}

export function signRefreshToken(payload, expiresIn = "20s") {
  console.log(env.JWT_REFRESH_SECRET);
  console.log(env.JWT_SECRET);
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn });
}

export function signAccessToken(payload, expiresIn = "6s") {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}

export function verifyRefreshToken(token) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET);
}
