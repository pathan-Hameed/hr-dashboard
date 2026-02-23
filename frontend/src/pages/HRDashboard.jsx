import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Avatar,
  Modal,
  Backdrop,
  Fade,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Email, Phone } from "@mui/icons-material";
import Sidebar from "../components/Sidebar.jsx";
import { apiRequest } from "../utils/api.js";

export default function HRDashboard() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("Loading...");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPhone, setSelectedPhone] = useState("");

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const token = localStorage.getItem("token");
        const data = await apiRequest("/applications", "GET", null, token);

        const result = data.data || data;
        setCandidates(result);

        if (result.length === 0) {
          setMessage("No candidates found.");
        } else {
          setMessage("");
        }
      } catch (err) {
        console.error("Failed to fetch candidates", err);
        setMessage(err.message || "Server error while fetching candidates.");
      }
    };

    fetchCandidates();
  }, []);

  const filteredCandidates = candidates.filter((candidate) =>
    candidate.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex", bgcolor: "#f4f6f8" }}>
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 4 },
          minHeight: "100vh",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Typography variant="h5" fontWeight="600">
            Candidates
          </Typography>

          <Box
            sx={{
              bgcolor: "white",
              px: 3,
              py: 1,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Total Applications
            </Typography>
            <Typography variant="h6" fontWeight="bold">
              {candidates.length}
            </Typography>
          </Box>
        </Box>

        {/* SEARCH */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "white",
            borderRadius: 3,
            px: 2,
            py: 1,
            mb: 4,
            boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          }}
        >
          <SearchIcon sx={{ color: "gray" }} />
          <TextField
            variant="standard"
            placeholder="Search candidates..."
            fullWidth
            InputProps={{ disableUnderline: true }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ ml: 1 }}
          />
        </Box>

        {/* EMPTY STATE */}
        {filteredCandidates.length === 0 && (
          <Box sx={{ textAlign: "center", mt: 8, color: "gray" }}>
            <Typography variant="h6">{message}</Typography>
          </Box>
        )}

        {/* CANDIDATE CARDS */}
        <Grid container spacing={3}>
          {filteredCandidates.map((candidate, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 4,
                  p: 2,
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <CardContent>
                  {/* Profile */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <Avatar
                      src={candidate.profilePic}
                      alt={candidate.fullName}
                      sx={{
                        width: 50,
                        height: 50,
                        bgcolor: "#111",
                        fontWeight: "bold",
                      }}
                    >
                      {candidate.fullName?.charAt(0)}
                    </Avatar>

                    <Box>
                      <Typography variant="subtitle1" fontWeight="600">
                        {candidate.fullName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {candidate.email}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Info Section */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", md: "row" },
                      justifyContent: "space-between",
                      gap: 2,
                    }}
                  >
                    <Box>
                      <Typography variant="body2">
                        <strong>Experience:</strong>{" "}
                        {candidate.experience}
                      </Typography>

                      <Typography variant="body2">
                        <strong>Skills:</strong>{" "}
                        {candidate.skills?.join(", ")}
                      </Typography>
                    </Box>

                    {/* Buttons */}
                    <Box sx={{ display: "flex", gap: 1, mt: { xs: 2, md: 0 } }}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Email />}
                        sx={{ borderRadius: 2 }}
                      >
                        Email
                      </Button>

                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Phone />}
                        sx={{
                          borderRadius: 2,
                          bgcolor: "#111",
                          "&:hover": { bgcolor: "#333" },
                        }}
                        onClick={() => {
                          setSelectedPhone(candidate.phone);
                          setIsOpen(true);
                        }}
                      >
                        Call
                      </Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* PHONE MODAL */}
        <Modal
          open={isOpen}
          onClose={() => setIsOpen(false)}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 300,
              sx: {
                backdropFilter: "blur(6px)",
                backgroundColor: "rgba(0,0,0,0.4)",
              },
            },
          }}
        >
          <Fade in={isOpen}>
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 350,
                bgcolor: "white",
                borderRadius: 4,
                boxShadow: 24,
                p: 4,
                textAlign: "center",
              }}
            >
              <Typography variant="h6" mb={2}>
                Candidate Phone Number
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                component="a"
                href={`tel:${selectedPhone}`}
                sx={{
                  textDecoration: "none",
                  color: "primary.main",
                }}
              >
                {selectedPhone}
              </Typography>

              <Button
                sx={{ mt: 3 }}
                variant="contained"
                onClick={() => setIsOpen(false)}
              >
                Close
              </Button>
            </Box>
          </Fade>
        </Modal>
      </Box>
    </Box>
  );
}