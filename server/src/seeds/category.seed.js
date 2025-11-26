/* eslint n/no-process-exit: "off" */

import { getPool, connectDB } from "../config/database.js";
import { logger } from "../utils/logger.js";
import seedCategories from "./data/category.json" with { type: "json" };

export const seed = async () => {
  try {
    await connectDB();

    let pool = getPool();
    await pool.request().query("DELETE FROM Categories");

    for (const category of seedCategories) {
      await pool
        .request()
        .input("Name", category.name)
        .input("Description", category.description ?? undefined)
        .execute("AddCategory"); // EXEC AddCategory <param_1> , <param_2> , ...
    }
  } catch (error) {
    logger.error("[SEED] Error", error);
  }
};
