import connectDB from "../lib/db.js";
import Challenge from "../models/challenge.models.js";

async function seed() {
  await connectDB();

  await Challenge.deleteMany(); // delete all existing challenges

  await Challenge.create([
    {
      title: "Lost Traveler",
      description: "Find the exact coordinates from the image metadata.",
      category: "GEOINT",
      difficulty: "easy",
      points: 100,
      flagHash: "CTF{19.0760_72.8777}",
      files: [
        {
          name: "mystery.jpg",
          url: "/uploads/mystery.jpg",
        },
      ],
      order: 1,
    },
    {
      title: "Hidden Tweet",
      description: "Find the deleted tweet using OSINT methods.",
      category: "SOCIAL_MEDIA",
      difficulty: "medium",
      points: 200,
      flagHash: "CTF{archive_found}",
      order: 2,
    },
  ]);

  console.log("Challenges seeded successfully");
  process.exit();
}

seed();
