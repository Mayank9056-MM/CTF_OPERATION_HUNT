import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const challengeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["SOCIAL_MEDIA", "FORENSICS", "WEB", "GEOINT", "CRYPTO", "MISC"],
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["easy", "medium", "hard"],
    },
    points: {
      type: Number,
      required: true,
    },
    flagHash: {
      type: String,
      required: true,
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
