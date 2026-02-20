import mongoose from "mongoose";
import bcrypt from "bcryptjs";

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
      required: [true, "Flag is required"],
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
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isLocked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

challengeSchema.pre("save", async function () {
  // hash flag
  if (this.isModified("flagHash")) {
    this.flagHash = await bcrypt.hash(this.flagHash, 10);
  }
});

const Challenge =
  mongoose.models.Challenge || mongoose.model("Challenge", challengeSchema);

export default Challenge;
