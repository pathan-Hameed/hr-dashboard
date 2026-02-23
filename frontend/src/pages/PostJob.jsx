import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Card,
  CardContent,
  Grid,
  Switch,
  FormControlLabel,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import Sidebar from "../components/Sidebar";
import { apiRequest } from "../utils/api";

const JobPost = () => {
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

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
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
      console.log("Sending:", formattedData);

      const res = await apiRequest(
        "/jobs/create",
        "POST",
        formattedData,
        token,
      );

      console.log("Success:", res);
      alert("Job posted successfully!");
    } catch (error) {
      console.error("Error posting job:", error);
      alert(error.message || "Failed to post job");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">
      {/* sidebar  */}
      <Sidebar />

      <Card className="w-full max-w-4xl shadow-lg rounded-2xl">
        <CardContent>
          <Typography
            variant="h5"
            gutterBottom
            className="flex items-center gap-2"
          >
            <WorkIcon />
            Post a New Job
          </Typography>

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3} >
              <Grid item xs={12} md={6} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Job Title"
                  name="title"
                  value={formData.title}
                  fullWidth
                  required
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Company Name"
                  name="company"
                  value={formData.company}
                  fullWidth
                  required
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Location"
                  name="location"
                  value={formData.location}
                  fullWidth
                  required
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6} sx={{width: "100%"}}>
                <FormControl fullWidth required>
                  <InputLabel>Job Type</InputLabel>
                  <Select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                  >
                    <MenuItem value="Full-time">Full-time</MenuItem>
                    <MenuItem value="Part-time">Part-time</MenuItem>
                    <MenuItem value="Internship">Internship</MenuItem>
                    <MenuItem value="Contract">Contract</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6} sx={{width: "100%"}}>
                <FormControl fullWidth required>
                  <InputLabel>Experience Required</InputLabel>
                  <Select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    label="Experience Required"
                    fullWidth
                  >
                    <MenuItem value="Fresher">Fresher</MenuItem>
                    <MenuItem value="1-2 years">1-2 years</MenuItem>
                    <MenuItem value="3-5 years">3-5 years</MenuItem>
                    <MenuItem value="5+ years">5+ years</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={6} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Minimum Salary"
                  name="salaryMin"
                  type="number"
                  value={formData.salaryMin}
                  fullWidth
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={6} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Maximum Salary"
                  name="salaryMax"
                  type="number"
                  value={formData.salaryMax}
                  fullWidth
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Skills (comma separated)"
                  name="skills"
                  value={formData.skills}
                  fullWidth
                  required
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Job Description"
                  name="description"
                  value={formData.description}
                  multiline
                  rows={4}
                  fullWidth
                  required
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sx={{width: {xs:"100%", md:"auto"}}}>
                <TextField
                  label="Requirements"
                  name="requirements"
                  value={formData.requirements}
                  multiline
                  rows={3}
                  fullWidth
                  required
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label="Application Deadline"
                  name="deadline"
                  type="date"
                  value={formData.deadline}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  required
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.isRemote}
                      onChange={handleChange}
                      name="isRemote"
                    />
                  }
                  label="Remote Job"
                />
              </Grid>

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
    </div>
  );
};

export default JobPost;
