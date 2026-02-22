import connectDB from "../lib/db.js";
import Challenge from "../models/challenge.models.js";

async function seed() {
  await connectDB();
  await Challenge.deleteMany();

  await Challenge.create([

    // =========================
    // 🟢 SECTION A (4 Challenges)
    // =========================

    // Question 1
    {
      title: "A1 - Image Coordinates",
      description: "Question: Where was this image taken?\nTask: Extract GPS coordinates from metadata.",
      category: "GEOINT",
      difficulty: "easy",
      points: 100,
      flagHash: "CTF{19.0760_72.8777}",
      section: "A",
      sectionOrder: 1,
      unlockType: "NORMAL",
    },

    // Task 1
    {
      title: "A2 - Username Hunt",
      description: "Question: Find linked accounts.\nTask: Use OSINT tools to discover connected usernames.",
      category: "SOCIAL_MEDIA",
      difficulty: "easy",
      points: 120,
      flagHash: "CTF{linked_account_found}",
      section: "A",
      sectionOrder: 2,
      unlockType: "NORMAL",
    },

    // Question 2
    {
      title: "A3 - Hidden Text",
      description: "Question: What message is hidden?\nTask: Decode the Caesar cipher.",
      category: "CRYPTO",
      difficulty: "medium",
      points: 150,
      flagHash: "CTF{caesar_cracked}",
      section: "A",
      sectionOrder: 3,
      unlockType: "NORMAL",
    },

    // Task 2
    {
      title: "A4 - PDF Secret",
      description: "Question: What is inside the document?\nTask: Extract hidden metadata from PDF.",
      category: "FORENSICS",
      difficulty: "medium",
      points: 180,
      flagHash: "CTF{pdf_metadata_secret}",
      section: "A",
      sectionOrder: 4,
      unlockType: "NORMAL",
    },

    // =========================
    // 🟡 SECTION B (Unlock after A complete)
    // =========================

    {
      title: "B1 - Encoded Message",
      description: "Question: What does this Base64 string reveal?\nTask: Decode it properly.",
      category: "CRYPTO",
      difficulty: "medium",
      points: 200,
      flagHash: "CTF{base64_decoded}",
      section: "B",
      sectionOrder: 1,
      unlockType: "SECTION_COMPLETE",
    },

    {
      title: "B2 - Web Directory",
      description: "Question: Find the hidden directory.\nTask: Exploit directory listing.",
      category: "WEB",
      difficulty: "hard",
      points: 250,
      flagHash: "CTF{hidden_directory_found}",
      section: "B",
      sectionOrder: 2,
      unlockType: "SECTION_COMPLETE",
    },

    {
      title: "B3 - Steganography",
      description: "Question: What is hidden in the image?\nTask: Extract hidden message using stego tools.",
      category: "FORENSICS",
      difficulty: "hard",
      points: 300,
      flagHash: "CTF{stego_secret}",
      section: "B",
      sectionOrder: 3,
      unlockType: "SECTION_COMPLETE",
    },

    {
      title: "B4 - SQL Injection",
      description: "Question: Bypass login form.\nTask: Perform SQL injection attack.",
      category: "WEB",
      difficulty: "hard",
      points: 350,
      flagHash: "CTF{sql_injection_success}",
      section: "B",
      sectionOrder: 4,
      unlockType: "SECTION_COMPLETE",
    },

    // =========================
    // 🔴 SECTION C (Sequential Unlock)
    // =========================

    // Question 1 (With 3 SubQuestions)
    {
      title: "C1 - Multi-Layer Cipher",
      description: "Solve all sub-layers to unlock final flag.",
      category: "CRYPTO",
      difficulty: "hard",
      points: 500,
      flagHash: "CTF{master_cipher_complete}",
      section: "C",
      sectionOrder: 1,
      unlockType: "SEQUENTIAL",
      hasSubQuestions: true,
      subQuestions: [
        {
          question: {
            title: "Layer 1",
            description: "Decode Base64 string.",
            flagHash: "CTF{layer1_done}",
          },
          order: 1,
        },
        {
          question: {
            title: "Layer 2",
            description: "Reverse the output.",
            flagHash: "CTF{layer2_done}",
          },
          order: 2,
        },
        {
          question: {
            title: "Layer 3",
            description: "Decrypt AES-128 encrypted string.",
            flagHash: "CTF{layer3_done}",
          },
          order: 3,
        },
      ],
    },

    // Question 2
    {
      title: "C2 - Digital Trail",
      description: "Question: Track the digital footprint.\nTask: Identify IP origin using logs.",
      category: "FORENSICS",
      difficulty: "hard",
      points: 400,
      flagHash: "CTF{ip_origin_found}",
      section: "C",
      sectionOrder: 2,
      unlockType: "SEQUENTIAL",
    },

    // Task 1
    {
      title: "C3 - Advanced Exploit",
      description: "Question: Escalate privileges.\nTask: Exploit misconfigured server.",
      category: "WEB",
      difficulty: "hard",
      points: 450,
      flagHash: "CTF{privilege_escalation}",
      section: "C",
      sectionOrder: 3,
      unlockType: "SEQUENTIAL",
    },

    // Task 2
    {
      title: "C4 - Final Forensics",
      description: "Question: Analyze memory dump.\nTask: Extract hidden flag from RAM dump.",
      category: "FORENSICS",
      difficulty: "hard",
      points: 500,
      flagHash: "CTF{memory_dump_flag}",
      section: "C",
      sectionOrder: 4,
      unlockType: "SEQUENTIAL",
    },

  ]);

  console.log("✅ 12 Challenges Seeded Successfully");
  process.exit();
}

seed();