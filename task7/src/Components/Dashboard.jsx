import React, { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Typography, Box } from "@mui/material";
import { GlassCard } from "./MaterialStyles";

export default function Dashboard() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/doctors")
    .then((res) => setDoctors(res.data))
    .catch((e) => console.error(e));
    axios.get("http://localhost:5000/patients")
    .then((res) => setPatients(res.data))
    .catch((e) => console.error(e));
    axios.get("http://localhost:5000/appointments")
    .then((res) => setAppointments(res.data))
    .catch((e) => console.error(e));
  }, []);

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <GlassCard>
            <Typography variant="subtitle2" color="text.secondary">DOCTORS</Typography>
            <Typography variant="h3" sx={{ mt: 1 }}>{doctors.length}</Typography>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={4}>
          <GlassCard>
            <Typography variant="subtitle2" color="text.secondary">PATIENTS</Typography>
            <Typography variant="h3" sx={{ mt: 1 }}>{patients.length}</Typography>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={4}>
          <GlassCard>
            <Typography variant="subtitle2" color="text.secondary">APPOINTMENTS</Typography>
            <Typography variant="h3" sx={{ mt: 1 }}>{appointments.length}</Typography>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
