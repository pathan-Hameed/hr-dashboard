// services/jobService.js
import { apiRequest } from "../utils/api";

export const getAllJobs = async () => {
  const token = localStorage.getItem("token");

  const response = await apiRequest(
    "/jobs/allJobs",
    "GET",
    null,
    token
  );

  return response;
};