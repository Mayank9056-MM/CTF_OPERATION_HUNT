import User from "../models/user.models.js";
import connectDB from "../lib/db.js";


const seedAdmin = async () => {
    console.log("Seeding admin user")

    await connectDB()

    const existingAdmin = await User.findOne({ email: "admin@ctf.com", role: "admin" })

    console.log("Existing admin user:", existingAdmin)

    if (existingAdmin) {
        console.log("Admin user already exists")
        process.exit(1)
    }

    const adminUser = new User.create({
        username: "admin",
        email: "admin@ctf.com",
        password: "password",
        role: "admin",
        fullName: "Admin User",
        isVerified: true
    })

    if (!adminUser) {
        console.log("Failed to create admin user")
        process.exit(1)
    }

    console.log("Admin user created successfully")
}

seedAdmin()

process.exit();

