import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Typography, Box, TextField } from "@mui/material";
import { GlassCard, PrimaryButton } from "./MaterialStyles";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin() {
    if (username === "doctor" && password === "1234") {
      alert("Login successful");
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <Box sx={{ maxWidth: 420, mx: "auto", mt: 6 }}>
      <GlassCard>
        <Typography variant="h5" sx={{ mb: 2 }}>Doctor Login</Typography>

        <TextField label="Username" fullWidth value={username} onChange={(e) => setUsername(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Password" type="password" fullWidth value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 2 }} />

        <PrimaryButton variant="contained" fullWidth onClick={handleLogin}>
          Login
        </PrimaryButton>
      </GlassCard>
    </Box>
  );
}

