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
    },

    // A4 - Task with Excel file
    {
      title: "A4 - Encoded Message Intercept", // check
      description:
        "Question: A publicly accessible web page contains information about immigrant populations in the United States. An accompanying Excel sheet has also been provided. Correlate the data between the pdf and the spreadsheet to uncover hidden information and reconstruct the final flag.",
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
          name: "secrets.zip",
          url: "/uploads/secrets.zip",
        },
      ],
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
      imageUrl: ["/uploads/toraboramountains.png"], // send url
    },

    // B3 - Question
    {
      title: "B3 - Tora Bora Bombing Timeline",
      description:
        "Question: During military operations in the Tora Bora region, coordinated bombing campaigns were conducted by U.S. forces alongside the Northern Alliance. Determine the total duration of the bombing campaign in days.",
      category: "MISC",
      difficulty: "medium",
      points: 300,
      flagHash: "CTF{11_days}",
      section: "B",
      sectionOrder: 3,
      unlockType: "SECTION_COMPLETE",
      type: "QUESTION",
    },

    // B4 - Task with PDF (view only)
    {
      title: "B4 -  The Courier's Itinerary", //check
      description:
        `During a raid on a suspected Al Qaeda safehouse in Peshawar, operatives recovered a single digital photograph (courier_travel_log.jpg). Our technical analysts suspect the courier was using this image to smuggle encrypted instructions.\nWe believe the hidden contents contain a highly obfuscated payload that serves as the decryption key for a secure digital dead drop.\nAnalyst Directive:\n 1. Use standard image steganography or file extraction tools to pull the hidden data embedded within the JPEG.\n\n2. The terrorist network utilizes a multi-layered encoding standard that relies heavily on string manipulation and structural reversal to defeat automated decoding tools. You must peel back the layers of obfuscation and reverse-engineer their encryption steps.\n\n3. The final decoded string is the password required to unlock the secure Pastebin URL recovered from the safehouse.\n\nQuestion: Extract the hidden file from the image, decode the payload to reveal the password, and use it to unlock the secure drop. What is the final flag hidden inside the locked paste?\nFlag Format: FLAG{Target_String}\n
(Example: FLAG{C0uri3r_P4ssw0rd_Br3ach})\n Url: https://pastebin.com/eM9pXeCY`,
      category: "WEB",
      difficulty: "hard",
      points: 350,
      flagHash: "CTF{i_am_going_to_surrender}",
      section: "B",
      sectionOrder: 4,
      unlockType: "SECTION_COMPLETE",
      type: "TASK",
      hasImage: true,
      imageUrl: [
        "/uploads/courier_travel_log.jpeg",
      ],
      hints: [
        { text: "Are automated decoding tools (like CyberChef's 'Magic' wand) failing to decode the text you extracted? Look closely at the structure of the string. If standard encoding padding (like the = signs in Base64) is at the wrong end, you will need to manually reverse the text before the computer can understand it.", penalty: 350 },
        { text: "Once you successfully decode the text and get a readable string, don't submit it as the flag! Remember the objective: that string is the decryption password. You must enter it into the locked secure drop link to reveal the final flag.", penalty: 500 },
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
      flagHash: "CTF{ibrahim_saeed_ahmed}",
      section: "C",
      sectionOrder: 1,
      unlockType: "SEQUENTIAL",
      type: "QUESTION",
    },

    // C2 - Task
    {
      title: "C2 -  The Abbottabad Anomaly", // check
      description:
        "JSOC (Joint Special Operations Command) is preparing to authorize a raid, but they cannot strike a densely populated suburban sector without an exact physical address.\nReview the intelligence dossier (Abbottabad_Recon_Data.zip). You must cross-reference the structural footprint and behavioral anomalies outlined in the NSA Surveillance Summary with the intercepted civilian web chatter and the local property registry.\nBy connecting the physical profile of the compound and the actions of its secretive residents to local public records, identify the exact location of the HVT (High-Value Target).\nQuestion: What is the specific Plot Number of the fortified compound?\nFlag Format: CTF{plot_#}\n(Example: If the target is at Plot 99, submit CTF{plot_99})",
      category: "FORENSICS",
      difficulty: "hard",
      points: 400,
      flagHash: "CTF{plot_03}",
      section: "C",
      sectionOrder: 2,
      unlockType: "SEQUENTIAL",
      type: "TASK",
      files: [
        {
          name: "info.zip",
          url: "/uploads/info.zip",
        },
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
      flagHash: "CTF{operation_neptune_spear}",
      section: "C",
      sectionOrder: 3,
      unlockType: "SEQUENTIAL",
      type: "TASK",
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