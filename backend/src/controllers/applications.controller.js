  import Application from "../models/Application.js";
  import multer from "multer";
  import cloudinary from "../config/cloudinary.js";

  // ----------------------
  // 1️⃣ Multer Setup (Memory Storage)
  // ----------------------
  const storage = multer.memoryStorage();

  export const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  });

  const uploadToCloudinary = (fileBuffer, folder, resourceType = "auto") => {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: resourceType },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );
      stream.end(fileBuffer);
    });
  };

  // ----------------------
  // 2️⃣ Apply Job Controller
  // ----------------------
  export const applyJob = async (req, res) => {
    try {
      const { fullName, email, phone, experience, skills } = req.body;

      if (!fullName || !email || !phone || !experience || !skills) {
        return res.status(400).json({ message: "All fields are required" });
      }

      if (
        !req.files ||
        !req.files.resume?.length ||
        !req.files.profilePic?.length
      ) {
        return res.status(400).json({
          message: "Resume and Profile Picture are required.",
        });
      }

      const existing = await Application.findOne({ email });
      if (existing) {
        return res.status(400).json({
          message: "You have already applied for this job",
        });
      }

      const skillsArray =
        typeof skills === "string"
          ? skills.split(",").map((s) => s.trim())
          : skills;

      const resumeResult = await uploadToCloudinary(
        req.files.resume[0].buffer,
        "job_applications/resumes",
        "auto"
      );
      
      const profilePicResult = await uploadToCloudinary(
        req.files.profilePic[0].buffer,
        "job_applications/profile_pics",
        "image",
      );

      const newApplication = await Application.create({
        fullName,
        email,
        phone,
        experience,
        skills: skillsArray,
        profilePic: profilePicResult.secure_url,
        resume: resumeResult.secure_url,
        jobId,
      });

      return res.status(201).json({
        message: "Application submitted successfully",
        application: newApplication,
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Something went wrong",
      });
    }
  };

  // =======================
  // LIST OF APPLICATIONS 
  // =======================

  export const listApplication = async (req, res) => {
    try {

    const list = await Application.find({});

    if (!list) {
      res.status(200).json({message: "No Candidates Applied", success: true});
    }
    
    res.status(200).json({message: "list of candidates", success: true, data: list})
      
    } catch (error) {
      res.status(500).json({message: "Request Failed", success: false, error})
    }
  }
