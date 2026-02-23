// components/jobs/JobCard.jsx
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Box,
} from "@mui/material";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

const JobCard = ({ job }) => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
        minWidth: "300px"
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight="bold">
          {job.title}
        </Typography>

        <Typography variant="subtitle1" color="text.secondary">
          {job.company}
        </Typography>

        <Stack direction="row" spacing={2} mt={1}>
          <Box display="flex" alignItems="center" gap={0.5}>
            <LocationOnOutlinedIcon fontSize="small" />
            <Typography variant="body2">{job.location}</Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={0.5}>
            <WorkOutlineIcon fontSize="small" />
            <Typography variant="body2">{job.jobType}</Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} mt={2} flexWrap="wrap">
          {job.skills?.map((skill, index) => (
            <Chip key={index} label={skill} size="small" />
          ))}
        </Stack>

        <Typography variant="body2" mt={2} color="text.secondary">
          Experience: {job.experience}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Salary: ₹{job.salaryMin} - ₹{job.salaryMax}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default JobCard;