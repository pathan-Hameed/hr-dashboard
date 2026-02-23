import { Grid, TextField } from "@mui/material";

export default function JobDescription({ formData, handleChange }) {
  return (
    <>
      <Grid item xs={12}>
        <TextField
          label="Skills (comma separated)"
          name="skills"
          value={formData.skills}
          fullWidth
          required
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12}>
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

      <Grid item xs={12}>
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

      <Grid item xs={12}>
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
    </>
  );
}