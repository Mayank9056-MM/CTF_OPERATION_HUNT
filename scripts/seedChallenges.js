import connectDB from "../lib/db.js";
import Challenge from "../models/challenge.models.js";
import "dotenv/config";

async function seed() {
  await connectDB();
  await Challenge.deleteMany();

  const webUrl = process.env.NEXT_PUBLIC_WEBSITE_URL

  console.log("🌐 Website URL from environment:", webUrl);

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
      title: "A1 - Digital Footprint Analysis", // check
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
      hints: [
        { text: "Think about early 2000s U.S. history.", penalty: 50 },
        { text: "The event occurred in September.", penalty: 100 },
        { text: "It is commonly referred to as 9/11.", penalty: 150 },
      ],
    },

    // A2 - Task with Images (downloadable)
    {
      title: "A2 - Silent Evidence", // check
      description:
        "Question: Three photographs of the World Trade Center towers have surfaced from an anonymous drop. Find out what traces they left behind",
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
      hints: [
        { text: "Metadata can reveal more than pixels.", penalty: 50 },
        { text: "Check EXIF data of the images.", penalty: 100 },
        { text: "Look at author or software fields.", penalty: 150 },
      ],
    },

    // A3 - Question
    {
      title: "A3 - Open Source Intelligence Lookup", // check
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
      hints: [
        { text: "Think about anti-money laundering tactics.", penalty: 50 },
        { text: "It involves splitting transactions.", penalty: 100 },
        { text: "The term starts with 'S'.", penalty: 150 },
      ],
    },

    // A4 - Task with Excel file
    {
      title: "A4 - Encoded Message Intercept", // check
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
      hints: [
        { text: "Correlate spreadsheet data with webpage info.", penalty: 50 },
        { text: "Look for hidden metadata or encoding.", penalty: 100 },
        { text: "EXIF data may contain hidden strings.", penalty: 150 },
      ],
      hasPdf: true,
      pdfUrl: "/uploads/The-911-terrorist-2.pdf",
    },

    // =========================
    // 🟡 SECTION B (4 Challenges)
    // =========================

    // B1 - Question
    {
      title: "B1 - Post-9/11 Hideout Investigation", // check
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
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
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
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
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
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
    },

    // B4 - Task with PDF (view only)
    {
      title: "B4 - Document Analysis", // has to come descrioption and title only
      description:
        `Question: A classified document has been intercepted. Analyze the PDF document carefully to extract hidden information and construct the flag. Url: https://pastebin.com/eM9pXeCY`,
      category: "WEB",
      difficulty: "hard",
      points: 350,
      flagHash: "CTF{document_analysis_complete}",
      section: "B",
      sectionOrder: 4,
      unlockType: "SECTION_COMPLETE",
      type: "TASK",
      hasImage: true,
      imageUrl: [
        "/uploads/courier_travel_log.jpeg",
      ],
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
    },

    // =========================
    // 🔴 SECTION C (Sequential)
    // =========================

    // C1 - Question with 3 SubQuestions
    {
      title: "C1 - Trail of the Courier", // check
      description:
        "What was the name of the courier through whom the CIA located Osama bin Laden ?",
      category: "CRYPTO",
      difficulty: "hard",
      points: 500,
      flagHash: "CTF{Ibrahim Saeed Ahmed}",
      section: "C",
      sectionOrder: 1,
      unlockType: "SEQUENTIAL",
      type: "QUESTION",
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
    },

    // C2 - Task
    {
      title: "C2 -  Pattern of Life - Abbottabad", // has to come flag only
      description:
        "Question: Signals intelligence has tracked our primary courier to the Bilal Town neighborhood in Abbottabad, Pakistan. However, JSOC (Joint Special Operations Command) cannot authorize a raid on a bustling suburban sector without an exact physical address and a confirmed target alias.\nYou have been provided with a localized intelligence dossier (Abbottabad_Recon_Data.zip). Inside, you will find three distinct intelligence intercepts: an NSA surveillance summary, a local property registry, and translated civilian chatter from a neighborhood web forum.\nYour objective is to act as a geospatial intelligence analyst. You must synthesize these distinct data sources, piece together behavioral anomalies, and pierce through operational security measures to identify the exact plot number of the fortified compound and the specific alias of the courier residing there.\n",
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
          name: "Abbottabad_Recon_Data.zip",
          url: "/uploads/Abbottabad_Recon_Data.zip",
        },
      ],
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
    },

    // C3 - Task
    {
      title: "C3 - Hunt for the Target", //check
      description:
        "Question: What was the name of the U.S. operation in which the USA hunted Osama bin Laden?",
      category: "WEB",
      difficulty: "hard",
      points: 450,
      flagHash: "CTF{operationneptunespear}",
      section: "C",
      sectionOrder: 3,
      unlockType: "SEQUENTIAL",
      type: "TASK",
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
    },
    {
      title: "C4 -  The final hunt ", // check
      description: `You have intercepted a remote access panel connected to the city’s power control network.However, direct access is restricted — the login portal is protected by a password authentication system.\nAs a cybersecurity analyst, your objective is clear:\nGain access to the control panel.\nCrack the password.\nTrigger a complete citywide blackout before the suspects escape.\n Url: ${webUrl}/extra/login-page`,
      category: "WEB",
      difficulty: "hard",
      points: 500,
      flagHash: "CTF{yougottheaccess}",
      section: "C",
      sectionOrder: 4,
      unlockType: "SEQUENTIAL",
      type: "TASK",
      hasPdf: true,
      pdfUrl: "/uploads/credentials.pdf",
      hints: [
        { text: "The hideout was in South Asia.", penalty: 75 },
        { text: "It was near mountainous terrain.", penalty: 150 },
        { text: "The country was Afghanistan.", penalty: 250 },
      ],
    }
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