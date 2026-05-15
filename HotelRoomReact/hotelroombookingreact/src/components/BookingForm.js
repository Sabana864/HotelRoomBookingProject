// src/components/BookingForm.js
import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  Paper,
  Grid,
} from "@mui/material";

export default function BookingForm() {
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    adults: "",
    children: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Booking request:\nCheck-in: ${form.checkIn}\nCheck-out: ${form.checkOut}\nAdults: ${form.adults}\nChildren: ${form.children}`
    );
  };

  return (
    <Box
      sx={{
        py: 10,
        px: { xs: 2, md: 8 },
        background: "linear-gradient(135deg, #ffffff, #f5e2c8)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 1100,
          mx: "auto",
          p: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "#0f0f0f",
          borderRadius: "16px",
          border: "1px solid #2c2c2c",
        }}
      >
        <Grid container spacing={4} alignItems="center">
          {/* LEFT FORM */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: "bold",
                color: "#d4af37",
                mb: 1,
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Rooms Reservation
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#f5f5f5",
                mb: 3,
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Check Availability
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                type="date"
                label="Check-In"
                name="checkIn"
                InputLabelProps={{ shrink: true }}
                value={form.checkIn}
                onChange={handleChange}
                sx={{
                  mb: 3,
                  "& .MuiInputBase-root": {
                    color: "#fff",
                    bgcolor: "#1a1a1a",
                  },
                  "& .MuiInputLabel-root": { color: "#aaa" },
                  "& fieldset": { borderColor: "#444" },
                  "&:hover fieldset": { borderColor: "#c0c0c0" },
                }}
              />

              <TextField
                fullWidth
                type="date"
                label="Check-Out"
                name="checkOut"
                InputLabelProps={{ shrink: true }}
                value={form.checkOut}
                onChange={handleChange}
                sx={{
                  mb: 3,
                  "& .MuiInputBase-root": {
                    color: "#fff",
                    bgcolor: "#1a1a1a",
                  },
                  "& .MuiInputLabel-root": { color: "#aaa" },
                  "& fieldset": { borderColor: "#444" },
                  "&:hover fieldset": { borderColor: "#c0c0c0" },
                }}
              />

              <TextField
                select
                fullWidth
                label="Adults"
                name="adults"
                value={form.adults}
                onChange={handleChange}
                sx={{
                  mb: 3,
                  "& .MuiInputBase-root": {
                    color: "#fff",
                    bgcolor: "#1a1a1a",
                  },
                  "& .MuiInputLabel-root": { color: "#aaa" },
                  "& fieldset": { borderColor: "#444" },
                  "&:hover fieldset": { borderColor: "#c0c0c0" },
                }}
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <MenuItem key={num} value={num}>
                    {num}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                label="Children"
                name="children"
                value={form.children}
                onChange={handleChange}
                sx={{
                  mb: 3,
                  "& .MuiInputBase-root": {
                    color: "#fff",
                    bgcolor: "#1a1a1a",
                  },
                  "& .MuiInputLabel-root": { color: "#aaa" },
                  "& fieldset": { borderColor: "#444" },
                  "&:hover fieldset": { borderColor: "#c0c0c0" },
                }}
              >
                {[0, 1, 2, 3, 4].map((num) => (
                  <MenuItem key={num} value={num}>
                    {num}
                  </MenuItem>
                ))}
              </TextField>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 1,
                  bgcolor: "#d4af37",
                  color: "#111",
                  fontWeight: "bold",
                  py: 1.2,
                  fontSize: "1rem",
                  borderRadius: "30px",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    bgcolor: "#111",
                    color: "#fff",
                    border: "2px solid #c0c0c0",
                    boxShadow: "0 0 15px #c0c0c0",
                  },
                }}
              >
                Check Availability
              </Button>
            </Box>
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Box
              component="img"
              src="/images/booking.jpg"
              alt="LuxuryStay Booking"
              sx={{
                width: "100%",
                maxWidth: 420,
                borderRadius: 3,
                boxShadow: "0 8px 25px rgba(0,0,0,0.6)",
                transition: "0.5s",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 0 20px #c0c0c0",
                  border: "1px solid #c0c0c0",
                },
              }}
            />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
