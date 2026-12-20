import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const subQuestionSchema = new mongoose.Schema({
  question: {
    title: String,
    description: String,
    flagHash: String,
  },
  order: {
    type: Number,
    required: true,
  },
});

const challengeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["SOCIAL_MEDIA", "FORENSICS", "WEB", "GEOINT", "CRYPTO", "MISC"],
      default: "SOCIAL_MEDIA",
    },
    difficulty: {
      type: String,
      required: [true, "Difficulty is required"],
      enum: ["easy", "medium", "hard"],
      default: "easy",
    },
    points: {
      type: Number,
      required: [true, "Points is required"],
    },
    flagHash: {
      type: String,
      default: null,
    },
    section: {
      type: String,
      enum: ["A", "B", "C"],
      required: true,
    },
    sectionOrder: {
      type: Number,
      required: true,
    },
    unlockType: {
      type: String,
      enum: ["NORMAL", "SECTION_COMPLETE", "SEQUENTIAL"],
      default: "NORMAL",
    },
    type: {
      type: String,
      enum: ["QUESTION", "TASK"],
      default: "QUESTION",
    },
    subQuestions: [subQuestionSchema],
    // Image support
    hasImage: {
      type: Boolean,
      default: false,
    },
    imageUrl: [{
      type: String,
      default: null,
    }],
    // PDF support (non-downloadable)
    hasPdf: {
      type: Boolean,
      default: false,
    },
    pdfUrl: {
      type: String,
      default: null,
    },
    hasSubQuestions: {
      type: Boolean,
      default: false,
    },
    hints: [
      {
        text: {
          type: String,
          default: "",
        },
        penalty: {
          type: Number,
          default: 100,
        },
      },
    ],
    files: [
      {
        name: String,
        url: String,
      },
    ],
    solves: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

challengeSchema.pre("save", async function () {
  // hash flag only when present and not already a bcrypt hash
  if (
    this.isModified("flagHash") &&
    this.flagHash &&
    !this.flagHash.startsWith("$2")
  ) {
    this.flagHash = await bcrypt.hash(this.flagHash, 10);
  }

  if (this.isModified("subQuestions")) {
    for (let sub of this.subQuestions) {
      if (sub.question.flagHash && !sub.question.flagHash.startsWith("$2")) {
        sub.question.flagHash = await bcrypt.hash(sub.question.flagHash, 10);
      }
    }
  }
});

const Challenge =
  mongoose.models.Challenge || mongoose.model("Challenge", challengeSchema);

export default Challenge;
