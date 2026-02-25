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
      default: false,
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
    hintsUsed: {
      type: [Number], // store hint indexes
      default: [],
    },

    totalPenalty: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

userProgressSchema.index({ userId: 1, challengeId: 1 }, { unique: true });

const userProgress =
  mongoose.models.userProgress ||
  mongoose.model("userProgress", userProgressSchema);

export default userProgress;
