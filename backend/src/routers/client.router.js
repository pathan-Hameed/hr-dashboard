// endpoint for client requests 
import express from 'express';
import { applyJob, listApplication, upload } from '../controllers/client.controller.js';

const clientRouter = express.Router();

clientRouter.post(
  "/applications",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "profilePic", maxCount: 1 },
  ]),
  applyJob
);

// list of applications
clientRouter.get('/applications', listApplication)

export default clientRouter;