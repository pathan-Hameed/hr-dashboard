import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    experience: {
      type: Number,
      required: true,
      min: 0,
    },

    skills: {
      type: [String], // Store as array instead of plain text
      required: true,
    },

    profilePic: {
      type: String, // store image URL or file path
      required: true,
    },

    resume: {
      type: String, // store resume URL or file path
      required: true,
    },

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
    },

    status: {
      type: String,
      enum: ["pending", "reviewed", "shortlisted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true } // automatically adds createdAt & updatedAt
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;