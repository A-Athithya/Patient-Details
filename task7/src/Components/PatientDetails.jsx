import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Typography, Grid } from "@mui/material";
import { GlassCard, PrimaryButton } from "./MaterialStyles";

export default function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/patients/" + id)
      .then((res) => {
        setPatient(res.data);
        return axios.get("http://localhost:5000/doctors/" + res.data.doctorId);
      })
      .then((d) => setDoctor(d.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!patient || !doctor) return <Typography sx={{ p: 3 }}>Loading...</Typography>;

  return (
    <Grid container justifyContent="center" sx={{ p: 3 }}>
      <Grid item xs={12} md={8}>
        <GlassCard>
          <Typography variant="h5" gutterBottom>Patient Details</Typography>

          <Typography variant="subtitle2" color="text.secondary">Name</Typography>
          <Typography variant="h6" sx={{ mb: 1 }}>{patient.name}</Typography>

          <Typography variant="subtitle2" color="text.secondary">Age</Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>{patient.age}</Typography>

          <Typography variant="subtitle2" color="text.secondary">Gender</Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>{patient.gender}</Typography>

          <Typography variant="subtitle2" color="text.secondary">Disease</Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>{patient.disease}</Typography>

          <Typography variant="subtitle2" color="text.secondary">Doctor</Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>{doctor.name} — {doctor.specialization}</Typography>

          <PrimaryButton variant="contained" onClick={() => navigate("/patients")}>
            Back to Patients
          </PrimaryButton>
        </GlassCard>
      </Grid>
    </Grid>
  );
}
