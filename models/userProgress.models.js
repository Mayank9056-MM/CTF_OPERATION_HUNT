import mongoose from "mongoose";

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },
    challengeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Challenge",
      required: [true, "challenge is required"],
    },
    isSolved: {
      type: Boolean,
      required: [true, "isSolved is required"],
    },
    solvedAt: {
      type: Date,
    },
    attempts: {
      type: Number,
      default: 0,
    },
    pointsAwarded: {
      type: Number,
      default: 0,
    },
    lockedUntil: {
      type: Date,
      default: null,
    },
    subQuestionProgress: [
      {
        subQuestionIndex: Number,
        isSolved: {
          type: Boolean,
          default: false,
        },
        solvedAt: {
          type: Date,
        },
      },
    ],
    hintsUsed: [
      {
        hintIndex: Number,
        usedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true },
);

userProgressSchema.index({ userId: 1, challengeId: 1 }, { unique: true });

const userProgress =
  mongoose.models.userProgress ||
  mongoose.model("userProgress", userProgressSchema);

export default userProgress;
