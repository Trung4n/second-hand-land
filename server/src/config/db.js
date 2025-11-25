import sql from "mssql";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

const config = {
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  server: env.DB_HOST,
  database: env.DB_NAME,
  port: env.DB_PORT,
  options: {
    encrypt: false,
    enableArithAbort: true,
    trustServerCertificate: true, //
  },
};

let pool;

export const connectDB = async () => {
  try {
    pool = await sql.connect(config);
    logger.info("SQL Server connected");
  } catch (err) {
    logger.error("SQL connection error", err);
    throw err;
  }
};

export const disconnectDB = async () => {
  try {
    if (pool) await pool.close();
    logger.info("SQL Server disconnected");
  } catch (err) {
    logger.error("SQL disconnect error", err);
  }
};

export const getPool = () => pool;
