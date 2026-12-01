// seed.js  (place in project root)
require("dotenv").config();

const { sequelize, User, Role } = require("./models");
const bcrypt = require('bcryptjs');

async function createAdminUser() {
  try {
    console.log("🔄 Connecting to database...");

    // Test connection first
    await sequelize.authenticate();
    console.log("✅ Database connected successfully!");

    // 1. Find or create Admin Role
    let adminRole = await Role.findOne({ where: { name: "admin" } });

    if (!adminRole) {
      adminRole = await Role.create({ name: "admin" });
      console.log("✅ Admin role created");
    } else {
      console.log("✅ Admin role already exists");
    }

    // 2. Delete old admin if exists
    await User.destroy({ where: { email: "admin@system.com" } });
    console.log("🗑️ Old admin user removed (if any)");

    // 3. Create new admin with hashed password
    const plainPassword = "Admin@123";
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const newAdmin = await User.create({
      full_name: "System Administrator",
      email: "admin@system.com",
      password: hashedPassword,
      role_id: adminRole.id,
      faculty_id: null,
      is_active: true
    });

    console.log("🎉 System Admin created successfully!");
    console.log("\n🔑 Login Credentials:");
    console.log("Email     : admin@system.com");
    console.log("Password  : Admin@123");

  } catch (error) {
    console.error("\n❌ Error:", error.message);
    
    if (error.message.includes("password must be a string")) {
      console.error("💡 Fix: Check your .env file - DB_PASSWORD is missing or empty.");
    }
    if (error.name === "SequelizeConnectionError") {
      console.error("💡 Check DB_NAME, DB_USER, DB_PASSWORD, and DB_HOST in .env");
    }
  } finally {
    await sequelize.close();
    console.log("\n✅ Connection closed.");
  }
}

createAdminUser();