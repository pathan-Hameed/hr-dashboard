import { Grid, TextField } from "@mui/material";

export default function JobBasicInfo({ formData, handleChange }) {
  return (
    <>
      <Grid item xs={12} md={6}>
        <TextField
          label="Job Title"
          name="title"
          value={formData.title}
          fullWidth
          required
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          label="Company Name"
          name="company"
          value={formData.company}
          fullWidth
          required
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12}>
        <TextField
          label="Location"
          name="location"
          value={formData.location}
          fullWidth
          required
          onChange={handleChange}
        />
      </Grid>
    </>
  );
}