import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: function () {
        return !this.isRemote; // location required only if not remote
      },
      trim: true,
    },

    jobType: {
      type: String,
      required: true,
      enum: ["Full-time", "Part-time", "Internship", "Contract", "Freelance"],
    },

    experience: {
      type: String,
      required: true,
      enum: ["Fresher", "1-2 years", "3-5 years", "5+ years"],
    },

    salaryMin: {
      type: Number,
      required: true,
      min: 0,
    },

    salaryMax: {
      type: Number,
      required: true,
      validate: {
        validator: function (value) {
          return value >= this.salaryMin;
        },
        message: "Maximum salary must be greater than minimum salary",
      },
    },

    skills: {
      type: [String], // array of skills
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    requirements: {
      type: String,
      required: true,
    },

    deadline: {
      type: Date,
      required: true,
    },

    isRemote: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true, // for soft delete / job expiry
    },
  },
  { timestamps: true }
);

const Jobs = mongoose.model("Jobs", jobSchema);

export default Jobs;