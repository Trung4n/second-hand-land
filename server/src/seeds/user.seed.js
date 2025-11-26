/* eslint n/no-process-exit: "off" */
import { connectDB, getPool } from "../config/database.js";
import { logger } from "../utils/logger.js";
import seedUsers from "./data/user.json" with { type: "json" };

export const seed = async () => {
  try {
    await connectDB();
    let adminsMap = [];

    let pool = getPool();
    await pool.request().query("DELETE FROM CustomerAddresses");
    await pool.request().query("DELETE FROM BannedCustomers");
    await pool.request().query("DELETE FROM Tickets");
    await pool.request().query("DELETE FROM Wallets");
    await pool.request().query("DELETE FROM Users");
    await pool.request().query("DELETE FROM Customers");
    await pool.request().query("DELETE FROM Admins");

    for (const user of seedUsers) {
      const result = await pool
        .request()
        .input("FirstName", user.name?.firstName)
        .input("LastName", user.name?.lastName)
        .input("Mail", user.mail)
        .input("Password", user.password)
        .input("Role", user.role ?? "customer")
        .input("Status", user.status ?? "active")
        .execute("AddUser"); // EXEC AddUser <param_1> , <param_2> , ...
      const userId = result.recordset[0].Id;
      if (user.role === "admin") {
        await pool.request().input("UserId", userId).execute("AddAdmin");

        adminsMap.push({
          id: userId,
          email: user.mail,
        });
      } else {
        // customer
        await pool
          .request()
          .input("UserId", userId)
          .input("Phone", user.phone ?? undefined)
          .input("DateOfBirth", user.dateOfBirth ?? undefined)
          .input("Gender", user.gender ?? undefined)
          .execute("AddCustomer");
        // addresses
        if (Array.isArray(user.address)) {
          for (const addr of user.address) {
            await pool
              .request()
              .input("UserId", userId)
              .input("Address", addr.text)
              .input("IsDefault", addr.isDefault ?? false)
              .execute("AddCustomerAddress");
          }
        }
        if (user.banned) {
          const { reason, admin: adminEmail } = user.banned;

          const adminObj = adminsMap.find((a) => a.email === adminEmail);
          await pool
            .request()
            .input("CustomerId", userId)
            .input("AdminId", adminObj.id)
            .input("Reason", reason)
            .execute("AddBannedCustomer");
        }
        if (Array.isArray(user.tickets)) {
          for (const t of user.tickets) {
            await pool
              .request()
              .input("CustomerId", userId)
              .input("Description", t.description)
              .execute("AddTicket");
          }
        }
        // wallet
        // if (user.wallet) {
        await pool
          .request()
          .input("CustomerId", userId)
          // .input("Balance", user.wallet.balance)
          .execute("AddWallet");
        // }
      }
    }
  } catch (error) {
    logger.error("[SEED] Error", error);
  }
};
