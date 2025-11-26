import sql from "mssql";
import fs from "fs";
import path from "path";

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

export const initDB = async () => {
  try {
    const migrationsDir = path.join(process.cwd(), "src", "migrations");
    const folders = fs
      .readdirSync(migrationsDir, { withFileTypes: true })
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);

    for (const folder of folders) {
      const folderPath = path.join(migrationsDir, folder);
      const files = fs
        .readdirSync(folderPath)
        .filter((file) => file.endsWith(".sql"))
        .sort();

      for (const file of files) {
        const filePath = path.join(folderPath, file);
        const sql = fs.readFileSync(filePath, "utf8");
        logger.info(`Running migration: ${folder}/${file}`);
        await pool.request().query(sql);
      }
    }
    logger.info("All migrations executed successfully.");
  } catch (error) {
    logger.error("DB initialization error", error);
  }
};

export const getPool = () => pool;
