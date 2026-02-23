import { useState } from "react";
import { apiRequest } from "../utils/api";
import { useNavigate, Link } from "react-router-dom";
import { Paper, Typography, TextField, Button } from "@mui/material";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await apiRequest("/auth/register", "POST", form);

      navigate("/login"); // go to login after register

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-600">
      <Paper elevation={6} className="p-8 w-96 rounded-2xl">
        <Typography variant="h5" className="text-center mb-6 font-bold">
          Register
        </Typography>

        <form onSubmit={handleSubmit} className="space-y-4 my-12 flex flex-col gap-4">
          <TextField
            fullWidth
            label="Name"
            name="name"
            variant="outlined"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            variant="outlined"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            variant="outlined"
            onChange={handleChange}
          />

          {/* your MUI form */}
      {error && <p className="text-red-500">{error}</p>}
      <button onClick={handleSubmit} disabled={loading} 
            fullWidth
            variant="contained"
            type="submit"
            className="!bg-red-600 hover:!bg-red-700 py-4 text-white text-xl font-semibold">
        {loading ? "Registering..." : "Register"}
      </button>
        </form>

        <Typography className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 font-medium">
            Login
          </Link>
        </Typography>
      </Paper>
    </div>
    </>
  );
};

export default Register;