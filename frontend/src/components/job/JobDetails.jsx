import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
} from "@mui/material";

export default function JobDetails({ formData, handleChange }) {
  return (
    <>
      <Grid item xs={12} md={6}>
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

      <Grid item xs={12} md={6}>
        <FormControl fullWidth required>
          <InputLabel>Experience Required</InputLabel>
          <Select
            name="experience"
            value={formData.experience}
            onChange={handleChange}
          >
            <MenuItem value="Fresher">Fresher</MenuItem>
            <MenuItem value="1-2 years">1-2 years</MenuItem>
            <MenuItem value="3-5 years">3-5 years</MenuItem>
            <MenuItem value="5+ years">5+ years</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={6}>
        <TextField
          label="Minimum Salary"
          name="salaryMin"
          type="number"
          value={formData.salaryMin}
          fullWidth
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={6}>
        <TextField
          label="Maximum Salary"
          name="salaryMax"
          type="number"
          value={formData.salaryMax}
          fullWidth
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12}>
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
    </>
  );
}