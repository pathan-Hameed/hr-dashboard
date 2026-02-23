// pages/ListJobs.jsx
import React, { useEffect, useState } from "react";
import { Container, Typography, CircularProgress } from "@mui/material";
import Sidebar from "../components/Sidebar";
import JobList from "../components/job/JobList";
import { getAllJobs } from "../services/jobService";

const ListJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getAllJobs();
        // console.log("this is data: ", data);
        setJobs(data.data);
        // console.log("data is stored in jobs",jobs);
        
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-baseline bg-gray-100 mt-8">
      <Container>
        <Typography variant="h5" fontWeight="bold" gutterBottom sx={{marginBottom:{ xs: "10px", md: "30px"}}}>
          Available Jobs
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          <JobList jobs={jobs} />
        )}
      </Container>
    </div>
  );
};

export default ListJobs;