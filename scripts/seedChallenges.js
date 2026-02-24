import connectDB from "../lib/db.js";
import Challenge from "../models/challenge.models.js";

async function seed() {
  await connectDB();
  await Challenge.deleteMany();

  const webUrl = process.env.NEXT_PUBLIC_WEBSITE_URL

  if (!webUrl) {
    console.error("❌ NEXT_PUBLIC_WEBSITE_URL is not defined in the environment variables.");
    process.exit(1);
  }

  await Challenge.create([
    // =========================
    // 🟢 SECTION A (4 Challenges)
    // =========================

    // A1 - Question
    {
      title: "A1 - Digital Footprint Analysis",
      description:
        "Question: Investigate modern American history and identify the deadliest terrorist attack ever carried out on U.S. soil. Provide the commonly recognized name or date associated with this event. Submit your answer in the required flag format.",
      category: "SOCIAL_MEDIA",
      difficulty: "easy",
      points: 100,
      flagHash: "CTF{9/11}",
      section: "A",
      sectionOrder: 1,
      unlockType: "NORMAL",
      type: "QUESTION",
    },

    // A2 - Task with Images (downloadable)
    {
      title: "A2 - Metadata Extraction",
      description:
        "Question: You are provided with three images related to the Twin Towers. Hidden within the metadata of these files lies a flag. Carefully examine all embedded EXIF data, comments, and hidden attributes. Only one of the images contains the correct flag.",
      category: "FORENSICS",
      difficulty: "easy",
      points: 120,
      flagHash: "CTF{witness_photo_archive_9/11}",
      section: "A",
      sectionOrder: 2,
      unlockType: "NORMAL",
      type: "TASK",
      hasImage: true,
      imageUrl: [
        "/uploads/Img2.jpg.jpeg",
        "/uploads/Img3.jpg.jpeg",
        "/uploads/Img4.jpg.jpeg",
      ],
    },

    // A3 - Question
    {
      title: "A3 - Open Source Intelligence Lookup",
      description:
        "Question: Research the financial mechanisms used to fund the attack. Identify the specific technique that involves breaking large financial transactions into many smaller transfers in order to avoid regulatory detection and suspicion.",
      category: "GEOINT",
      difficulty: "medium",
      points: 150,
      flagHash: "CTF{structuring}",
      section: "A",
      sectionOrder: 3,
      unlockType: "NORMAL",
      type: "QUESTION",
    },

    // A4 - Task with Excel file
    {
      title: "A4 - Encoded Message Intercept",
      description:
        "Question: A publicly accessible web page contains information about immigrant populations in the United States. An accompanying Excel sheet has also been provided. Correlate the data between the webpage and the spreadsheet to uncover hidden information and reconstruct the final flag.",
      category: "CRYPTO",
      difficulty: "medium",
      points: 180,
      flagHash: "CTF{truth_hidden_in_exif}",
      section: "A",
      sectionOrder: 4,
      unlockType: "NORMAL",
      type: "TASK",
      files: [
        {
          name: "immigrant_data.xlsx",
          url: "/uploads/immigrant_data.xlsx",
        },
      ],
      hasPdf: true,
      pdfUrl: "/uploads/The-911-Hijackers-A-Factual-Record.pdf",
    },

    // =========================
    // 🟡 SECTION B (4 Challenges)
    // =========================

    // B1 - Question
    {
      title: "B1 - Post-9/11 Hideout Investigation",
      description:
        "Question: Following the September 11 attacks, global intelligence agencies launched an extensive manhunt. Identify the country where Osama bin Laden was believed to be hiding immediately after the attacks.",
      category: "GEOINT",
      difficulty: "medium",
      points: 200,
      flagHash: "CTF{afghanistan}",
      section: "B",
      sectionOrder: 1,
      unlockType: "SECTION_COMPLETE",
      type: "QUESTION",
    },

    // B2 - Task with Image (steganography)
    {
      title: "B2 - Steganography: Hidden Coordinates",
      description:
        "Question: An image file has been intercepted during the investigation. Intelligence suggests that a hidden URL is embedded within the image using steganographic techniques. Extract the concealed URL and navigate to it to retrieve the final flag.",
      category: "FORENSICS",
      difficulty: "hard",
      points: 250,
      flagHash: "CTF{iamhereinsidethecave}",
      section: "B",
      sectionOrder: 2,
      unlockType: "SECTION_COMPLETE",
      type: "TASK",
      hasImage: true,
      imageUrl: ["/uploads/toraboramountains.png"],
    },

    // B3 - Question
    {
      title: "B3 - Tora Bora Bombing Timeline",
      description:
        "Question: During military operations in the Tora Bora region, coordinated bombing campaigns were conducted by U.S. forces alongside the Northern Alliance. Determine the total duration of the bombing campaign in days.",
      category: "MISC",
      difficulty: "medium",
      points: 300,
      flagHash: "CTF{4_days}",
      section: "B",
      sectionOrder: 3,
      unlockType: "SECTION_COMPLETE",
      type: "QUESTION",
    },

    // B4 - Task with PDF (view only)
    {
      title: "B4 - Document Analysis",
      description:
        `Question: A classified document has been intercepted. Analyze the PDF document carefully to extract hidden information and construct the flag. Url: ${webUrl}/extra/login-page`,
      category: "WEB",
      difficulty: "hard",
      points: 350,
      flagHash: "CTF{document_analysis_complete}",
      section: "B",
      sectionOrder: 4,
      unlockType: "SECTION_COMPLETE",
      type: "TASK",
      hasPdf: true,
      pdfUrl: "/uploads/credentials.pdf",
    },

    // =========================
    // 🔴 SECTION C (Sequential)
    // =========================

    // C1 - Question with 3 SubQuestions
    {
      title: "C1 - Multi-Layer Intelligence Analysis",
      description:
        "Complete all three intelligence layers to reconstruct the final operation details. Each layer builds upon the previous one.",
      category: "CRYPTO",
      difficulty: "hard",
      points: 500,
      flagHash: "CTF{layer1_answer}|CTF{layer2_answer}|CTF{layer3_answer}",
      section: "C",
      sectionOrder: 1,
      unlockType: "SEQUENTIAL",
      type: "QUESTION",
      hasSubQuestions: true,
      subQuestions: [
        {
          question: {
            title: "Layer 1: Location Identification",
            description:
              "Based on the intelligence gathered, identify the primary compound location.",
            flagHash: "CTF{layer1_answer}",
          },
          order: 1,
        },
        {
          question: {
            title: "Layer 2: Timeline Analysis",
            description:
              "Determine the exact date of the operation (format: DD-MM-YYYY)",
            flagHash: "CTF{layer2_answer}",
          },
          order: 2,
        },
        {
          question: {
            title: "Layer 3: Operation Code",
            description: "Reveal the classified operation codename.",
            flagHash: "CTF{layer3_answer}",
          },
          order: 3,
        },
      ],
    },

    // C2 - Task
    {
      title: "C2 - Digital Trail Analysis",
      description:
        "Question: Analyze the digital footprint left behind. Track IP addresses and network logs to identify the origin point.",
      category: "FORENSICS",
      difficulty: "hard",
      points: 400,
      flagHash: "CTF{ip_origin_identified}",
      section: "C",
      sectionOrder: 2,
      unlockType: "SEQUENTIAL",
      type: "TASK",
      files: [
        {
          name: "network_logs.txt",
          url: "/uploads/network_logs.txt",
        },
      ],
    },

    // C3 - Task
    {
      title: "C3 - Final Verification", // web page login with username => ibharim_admin and password => password => flag CTF{yougottheaccess}
      description:
        `Question: Use all gathered intelligence to verify the final target location and operation success criteria.  Url: ${webUrl}/extra/login-page`,
      category: "WEB",
      difficulty: "hard",
      points: 450,
      flagHash: "CTF{yougottheaccess}",
      section: "C",
      sectionOrder: 3,
      unlockType: "SEQUENTIAL",
      type: "TASK",
    },
  ]);

  console.log("✅ Challenges Seeded Successfully");
  console.log("\n📁 Required files in /public/uploads/:");
  console.log("  - Img2.jpg.jpeg");
  console.log("  - Img3.jpg.jpeg");
  console.log("  - Img4.jpg.jpeg");
  console.log("  - immigrant_data.xlsx");
  console.log("  - stego_image.png");
  console.log("  - classified_document.pdf");
  console.log("  - network_logs.txt");
  process.exit();
}

seed();