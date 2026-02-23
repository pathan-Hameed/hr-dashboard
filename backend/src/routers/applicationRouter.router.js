// endpoint for client requests 
import express from 'express';
import { applyJob, listApplication, upload } from '../controllers/applications.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const applicationRouter = express.Router();

applicationRouter.post(
  "/applications",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "profilePic", maxCount: 1 },
  ]),
  applyJob
);

// list of applications
applicationRouter.get('/applications', verifyToken, listApplication)

export default applicationRouter;