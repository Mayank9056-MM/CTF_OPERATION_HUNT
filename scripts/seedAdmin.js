import User from "../models/user.models.js";
import connectDB from "../lib/db.js";

const seedAdmin = async () => {
  const email = (process.env.ADMIN_SEED_EMAIL || "admin@ctf.com")
    .trim()
    .toLowerCase();
  const username = (process.env.ADMIN_SEED_USERNAME || "admin")
    .trim()
    .toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!password || password.length < 12) {
    console.error(
      "ADMIN_SEED_PASSWORD env var (min 12 chars) is required to seed an admin user.",
    );
    process.exit(1);
  }

  await connectDB();

  const existingAdmin = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingAdmin) {
    console.log("Admin user already exists:", existingAdmin.email);
    process.exit(0);
  }

  await User.create({
    username,
    email,
    password,
    role: "admin",
    fullName: "Admin User",
    isVerified: true,
  });

  console.log("Admin user created successfully:", email);
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error("Failed to seed admin user:", err);
  process.exit(1);
});
