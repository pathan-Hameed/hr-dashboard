import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import { apiRequest } from "../../utils/api";

import JobBasicInfo from "./JobBasicInfo";
import JobDetails from "./JobDetails";
import JobDescription from "./JobDescription";

export default function JobPostForm() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "",
    experience: "",
    salaryMin: "",
    salaryMax: "",
    skills: "",
    description: "",
    requirements: "",
    deadline: "",
    isRemote: false,
  });
  const [reset, setReset] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "",
    experience: "",
    salaryMin: "",
    salaryMax: "",
    skills: "",
    description: "",
    requirements: "",
    deadline: "",
    isRemote: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedData = {
      ...formData,
      salaryMin: Number(formData.salaryMin),
      salaryMax: Number(formData.salaryMax),
      skills: formData.skills.split(",").map((s) => s.trim()),
    };

    try {
      const token = localStorage.getItem("token");
      await apiRequest("/jobs/create", "POST", formattedData, token);
      alert("Job posted successfully!");

      setFormData(reset);
    } catch (error) {
      alert(error.message || "Failed to post job");
    }
  };

  return (
    <Card className="w-full max-w-4xl shadow-lg rounded-2xl">
      <CardContent>
        <Typography variant="h5" gutterBottom className="flex items-center gap-2">
          <WorkIcon />
          Post a New Job
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <JobBasicInfo formData={formData} handleChange={handleChange} />
            <JobDetails formData={formData} handleChange={handleChange} />
            <JobDescription formData={formData} handleChange={handleChange} />

            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                type="submit"
              >
                Post Job
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
}