import connectDB from "../lib/db.js";
import Challenge from "../models/challenge.models.js";

async function seed() {
  await connectDB();

  await Challenge.deleteMany(); // delete all existing challenges

  await Challenge.create([
    // ---------------- SECTION A ----------------
    {
      title: "Lost Traveler",
      description: "Find the exact coordinates from the image metadata.",
      category: "GEOINT",
      difficulty: "easy",
      points: 100,
      flagHash: "CTF{19.0760_72.8777}", // will be auto-hashed
      section: "A",
      sectionOrder: 1,
      unlockType: "NORMAL",
      files: [
        {
          name: "mystery.jpg",
          url: "/uploads/mystery.jpg",
        },
      ],
      hints: [
        {
          text: "Check EXIF metadata.",
          penalty: 20,
        },
      ],
    },
    {
      title: "Hidden Tweet",
      description: "Find the deleted tweet using OSINT methods.",
      category: "SOCIAL_MEDIA",
      difficulty: "medium",
      points: 200,
      flagHash: "CTF{archive_found}",
      section: "A",
      sectionOrder: 2,
      unlockType: "NORMAL",
    },

    // ---------------- SECTION B (Unlock after A complete) ----------------
    {
      title: "Crypto Trail",
      description: "Decrypt the encoded message.",
      category: "CRYPTO",
      difficulty: "medium",
      points: 250,
      flagHash: "CTF{decryption_success}",
      section: "B",
      sectionOrder: 1,
      unlockType: "SECTION_COMPLETE",
    },

    // ---------------- SECTION C (Sequential Unlock) ----------------
    {
      title: "Multi-Layer Cipher",
      description: "Decode all sub-parts to unlock the final answer.",
      category: "CRYPTO",
      difficulty: "hard",
      points: 400,
      flagHash: "CTF{final_master_flag}",
      section: "C",
      sectionOrder: 1,
      unlockType: "SEQUENTIAL",
      subQuestions: [
        {
          title: "Layer 1",
          description: "Decode the Base64 string.",
          flagHash: "CTF{layer1_done}",
        },
        {
          title: "Layer 2",
          description: "Reverse the decoded output.",
          flagHash: "CTF{layer2_done}",
        },
        {
          title: "Layer 3",
          description: "Decrypt using AES.",
          flagHash: "CTF{layer3_done}",
        },
      ],
    },
  ]);

  console.log("Challenges seeded successfully");
  process.exit();
}

seed();
