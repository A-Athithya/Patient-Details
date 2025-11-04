import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Dashboard from "./Components/Dashboard";
import Patients from "./Components/Patients";
import PatientDetails from "./Components/PatientDetails";
import Login from "./Components/Login";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import LoginIcon from "@mui/icons-material/Login";

function Topbar() {
  const location = useLocation();
  return (
    <Box>
      <AppBar position="static" elevation={3}>
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Hospital Admin
          </Typography>

          <Button color="inherit" component={Link} to="/">
            <HomeIcon sx={{ mr: 1 }} /> Dashboard
          </Button>

          <Button color="inherit" component={Link} to="/patients">
            <PeopleIcon sx={{ mr: 1 }} /> Patients
          </Button>

          <Button color="inherit" component={Link} to="/login">
            <LoginIcon sx={{ mr: 1 }} /> Login
          </Button>
        </Toolbar>
      </AppBar>

      <Typography variant="body2" align="center" sx={{ mt: 1, color: "text.secondary" }}>
        Current route: <strong>{location.pathname}</strong>
      </Typography>
    </Box>
  );
}

export default function App() {
  return (
    <Router>
      <Topbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/patients/:id" element={<PatientDetails />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}
