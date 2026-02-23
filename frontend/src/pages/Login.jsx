import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api.js";
import { useNavigate, Link } from "react-router-dom";
import { Paper, Typography, TextField, Button } from "@mui/material";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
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

      const data = await apiRequest("/auth/login", "POST", form);

      localStorage.setItem("token", data.token);

      navigate("/");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      <Paper elevation={6} className="p-8 w-96 rounded-2xl">
        <Typography variant="h5" className="text-center mb-6 font-bold">
          Login
        </Typography>

        {error && <p className="text-red-500 text-center mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4 my-12 flex flex-col gap-4">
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

          <Button
            fullWidth
            variant="contained"
            type="submit"
            disabled={loading}
            className="!bg-blue-600 hover:!bg-blue-700"
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <Typography className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-medium">
            Register
          </Link>
        </Typography>
      </Paper>
    </div>
  );
};

export default Login;