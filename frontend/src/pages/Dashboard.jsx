import React, { useEffect, useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Avatar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Sidebar from "../components/Sidebar";
import { Email, Phone } from "@mui/icons-material";

export default function HRDashboard() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/applications", {
          credentials: "include",
        });
        const data = await res.json();
        console.log(data.data);

        if (res.ok) {
          setCandidates(data.data || data);
          setMessage(data.length === 0 ? "No candidates found." : "");
        } else {
          setMessage(data.message || "Failed to fetch candidates.");
        }
      } catch (err) {
        console.error("Failed to fetch candidates", err);
        setMessage("Server error while fetching candidates.");
      }
    };

    fetchCandidates();
  }, []);

  const filteredCandidates = candidates.filter((candidate) =>
    candidate.fullName?.toLowerCase().includes(search.toLowerCase()),
  );

  


  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: "#f5f5f5", p: 3, minHeight: "100vh" }}
      >
        <AppBar
          position="static"
          elevation={0}
          sx={{ bgcolor: "white", color: "black", mb: 3 }}
        >
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Candidates Dashboard
            </Typography>
          </Toolbar>
        </AppBar>

          <Toolbar sx={{bgcolor:"blue", color:"white", }}>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Total Number of candidates applied for job {candidates.length}
            </Typography>
          </Toolbar>

        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <SearchIcon sx={{ mr: 1 }} />
          <TextField
            label="Search by name"
            variant="outlined"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>

        <Grid
          container
          spacing={3}
          fullWidth
          sx={{
            display: "flex",
            flexDirection: "col",
            gap: "30px",
            alignItems: "flex-start",
          }}
        >
          {filteredCandidates.length > 0 ? (
            filteredCandidates.map((candidate, index) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={index}
                sx={{ width: "100%" }}
              >
                <Card elevation={3} fullWidth>
                  <CardContent fullWidth>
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
                        sx={{ width: 56, height: 56 }}
                      />
                      <Box>
                        <Typography variant="h6">
                          {candidate.fullName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {candidate.email}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "15px",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "15px",
                        }}
                      >
                        <Box sx={{display: "flex", alignItems: "center", gap:"8px"}}>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: "bold" }}
                          >
                            Experience:{" "}
                          </Typography>
                          <Typography>{candidate.experience}</Typography>
                        </Box>
                        <Box sx={{display: "flex", alignItems: "center", gap:"8px"}}>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: "bold" }}
                          >
                            Skills:{" "}
                          </Typography>
                          <Typography> {candidate.skills + ", "}</Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-around",
                          gap: "15px",
                        }}
                      >
                        <Button variant="contained" halfWidth>
                          <Email />
                          Email
                        </Button>
                        <Button variant="contained" halfWidth >
                          <Phone sx={{ mr: 2 }} />
                          <Typography>Call</Typography>
                        </Button>
                      </Box>
                    </Box>

                    <Box>
                      <iframe
                        src={candidate.resume}
                        width="100%"
                        height="600px"
                        style={{ border: "none" }}
                      /> 
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <Typography sx={{ ml: 2 }}>{message}</Typography>
          )}
        </Grid>
      </Box>
    </Box>
  );
}
