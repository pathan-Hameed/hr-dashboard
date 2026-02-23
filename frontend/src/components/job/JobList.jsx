// components/jobs/JobList.jsx
import React from "react";
import { Grid, Typography } from "@mui/material";
import JobCard from "./JobCard";

const JobList = ({ jobs }) => {
    // console.log(jobs.length);
    
  if (!jobs.length) {
    return (
      <Typography textAlign="center" mt={4}>
        No jobs posted yet.
      </Typography>
    );
  }

  return (
    <Grid container spacing={3}>
      {jobs.map((job) => (
        <Grid item xs={12} md={6} lg={4} key={job._id}>
          <JobCard job={job} />
        </Grid>
      ))}
    </Grid>
  );
};

export default JobList;