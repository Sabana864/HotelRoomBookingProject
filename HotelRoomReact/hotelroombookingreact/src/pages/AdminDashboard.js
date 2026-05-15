import React from "react";
import { Typography, Container } from "@mui/material";

export default function AdminDashboard() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Admin Dashboard</Typography>
      <Typography>Manage rooms, users, and bookings here.</Typography>
    </Container>
  );
}
