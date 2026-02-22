import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    challengeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Challenge",
      required: true,
    },
    submittedFlag: {
      type: String,
    },
    isCorrect: {
      type: Boolean,
      required: [true, "Submission is required"],
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

submissionSchema.index(
  { userId: 1, challengeId: 1, isCorrect: 1 },
  { unique: true, partialFilterExpression: { isCorrect: true } },
);
submissionSchema.index({ challengeId: 1, isCorrect: 1 });

const Submission =
  mongoose.models.Submission || mongoose.model("Submission", submissionSchema);

export default Submission;
