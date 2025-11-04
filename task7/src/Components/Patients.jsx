import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Grid,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Box,
  Stack,
  Avatar,
  Pagination,
  IconButton,
} from "@mui/material";
import { SearchField, GlassCard } from "./MaterialStyles";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [query, setQuery] = useState("");
  const [doctorFilter, setDoctorFilter] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const perPage = 3;

  useEffect(() => {
    axios.get("http://localhost:5000/patients")
    .then((res) => setPatients(res.data))
    .catch((e) => console.error(e));
    axios.get("http://localhost:5000/doctors")
    .then((res) => setDoctors(res.data))
    .catch((e) => console.error(e));
  }, []);

  const filtered = patients.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.disease.toLowerCase().includes(q);
    const matchesDoctor = !doctorFilter || p.doctorId === Number(doctorFilter);
    return matchesQuery && matchesDoctor;
  });

  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => setPage(1), [query, doctorFilter]);

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h4" sx={{ flex: 1 }}>Patients</Typography>

        <SearchField
          placeholder="Search by name or disease..."
          variant="outlined"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          size="small"
        />

        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel id="doctor-filter-label">Filter by Doctor</InputLabel>
          <Select
            labelId="doctor-filter-label"
            label="Filter by Doctor"
            value={doctorFilter}
            onChange={(e) => setDoctorFilter(e.target.value)}
          >
            <MenuItem value="">All Doctors</MenuItem>
            {doctors.map((d) => (
              <MenuItem key={d.id} value={d.id}>
                {d.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Grid container spacing={2}>
        {pageItems.length === 0 && (
          <Grid item xs={12}>
            <GlassCard>
              <Typography>No patients found.</Typography>
            </GlassCard>
          </Grid>
        )}

        {pageItems.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <GlassCard>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: "primary.main" }}>{(p.name || "U").charAt(0)}</Avatar>

                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Age: {p.age} - {p.disease}
                  </Typography>
                </Box>

                <IconButton color="primary" onClick={() => navigate(`/patients/${p.id}`)} title="View details">
                  <VisibilityIcon />
                </IconButton>
              </Stack>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 3, 
        alignItems:"center", position:"fixed", left:0, right:0, bottom:20, py:1, boxShadow:3 }}>
        <Pagination
          count={pageCount}
          page={page}
          onChange={(e, val) => setPage(val)}
          color="primary"
        />
      </Box>
    </Box>
  );
}
