import express from "express";
import {
  createJob,
  listJobs,
  deleteJobs,
  updatesJobs,
  deleteAllJobs,
} from "../controllers/jobs.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create", verifyToken, createJob);
router.get("/allJobs", verifyToken, listJobs);
router.put("/:id", verifyToken, updatesJobs);
router.delete("/:id", verifyToken, deleteJobs);
router.delete("/", verifyToken, deleteAllJobs);

export default router;