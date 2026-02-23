import Jobs from "../models/JobPost.js";

/* ===============================
   CREATE JOB
================================= */
export const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      experience,
      salaryMin,
      salaryMax,
      skills,
      description,
      requirements,
      deadline,
      isRemote,
    } = req.body;

    const job = await Jobs.create({
      title,
      company,
      location,
      jobType,
      experience,
      salaryMin,
      salaryMax,
      skills,
      description,
      requirements,
      deadline,
      isRemote,
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    console.error("Create Job Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   LIST ALL JOBS
================================= */
export const listJobs = async (req, res) => {
  try {
    const jobs = await Jobs.find({ isActive: true }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("List Jobs Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   DELETE JOB (Soft Delete)
================================= */
export const deleteJobs = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Jobs.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("Delete Job Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   UPDATE JOB
================================= */
export const updatesJobs = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedJob = await Jobs.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true, // very important
      }
    );

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      updatedJob,
    });
  } catch (error) {
    console.error("Update Job Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   DELETE ALL JOBS
================================= */
export const deleteAllJobs = async (req, res) => {
  try {
    await Jobs.deleteMany({});

    res.status(200).json({
      success: true,
      message: "All jobs deleted successfully",
    });
  } catch (error) {
    console.error("Delete All Jobs Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};