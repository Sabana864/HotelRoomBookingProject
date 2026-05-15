// src/pages/CheckAvailability.js
import React, { useState } from "react";
import { FaAward, FaPhoneAlt } from "react-icons/fa";
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const CheckAvailability = () => {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const handleSubmit = () => {
    alert(
      `Check Availability:\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nAdults: ${adults}\nChildren: ${children}`
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 10 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 5,
          bgcolor: "#000", // black background
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 5px 25px rgba(0,0,0,0.8)",
        }}
      >
        {/* Left Form */}
        <Box
          sx={{
            flex: "1 1 45%",
            bgcolor: "#111",
            p: 5,
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: "#C0C0C0", letterSpacing: 2 }}
          >
            Rooms Reservation
          </Typography>
          <Typography
            variant="h4"
            sx={{ mb: 4, color: "#fff", fontWeight: "bold" }}
          >
            Check Availability
          </Typography>

          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Check-in"
              value={checkIn}
              onChange={(newValue) => setCheckIn(newValue)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  sx: {
                    mb: 3,
                    input: { color: "#fff" },
                    label: { color: "#aaa" },
                  },
                },
              }}
            />
            <DatePicker
              label="Check-out"
              value={checkOut}
              onChange={(newValue) => setCheckOut(newValue)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  sx: {
                    mb: 3,
                    input: { color: "#fff" },
                    label: { color: "#aaa" },
                  },
                },
              }}
            />
          </LocalizationProvider>

          <TextField
            select
            label="Adult"
            value={adults}
            onChange={(e) => setAdults(e.target.value)}
            fullWidth
            sx={{ mb: 3, input: { color: "#fff" }, label: { color: "#aaa" } }}
          >
            {[1, 2, 3, 4].map((num) => (
              <MenuItem key={num} value={num}>
                Adult {num}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Children"
            value={children}
            onChange={(e) => setChildren(e.target.value)}
            fullWidth
            sx={{ mb: 4, input: { color: "#fff" }, label: { color: "#aaa" } }}
          >
            {[0, 1, 2, 3].map((num) => (
              <MenuItem key={num} value={num}>
                Children {num}
              </MenuItem>
            ))}
          </TextField>

          {/* Silver Button */}
          <Button
            fullWidth
            variant="contained"
            onClick={handleSubmit}
            sx={{
              background: "linear-gradient(135deg, #C0C0C0, #E0E0E0)",
              color: "#000",
              fontWeight: "bold",
              py: 1.4,
              borderRadius: "30px",
              transition: "all 0.3s ease-in-out",
              "&:hover": {
                background: "linear-gradient(135deg, #E0E0E0, #C0C0C0)",
                boxShadow: "0 0 15px rgba(192,192,192,0.8)",
                color: "#111",
              },
            }}
          >
            Check Availability
          </Button>
        </Box>

        {/* Right Content */}
        <Box
          sx={{
            flex: "1 1 50%",
            backgroundImage: `url(/images/room1.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            p: 5,
            color: "#fff",
            position: "relative",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(0,0,0,0.5)",
            }}
          />
          <Box sx={{ position: "relative", zIndex: 2 }}>
            <Typography
              variant="overline"
              sx={{ color: "#C0C0C0", letterSpacing: 2 }}
            >
              Booking Room
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontWeight: "bold", mb: 3, maxWidth: "70%" }}
            >
              Excellence In Every Moment Of Your Stay
            </Typography>

            {/* Awards */}
            <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
              <FaAward className="text-[#C0C0C0] text-xl" />
              <FaAward className="text-[#C0C0C0] text-xl" />
              <FaAward className="text-[#C0C0C0] text-xl" />
            </Box>

            {/* Contact Info */}
            <Typography variant="body1" sx={{ color: "#C0C0C0" }}>
              <strong>Booking Now:</strong>
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
              <FaPhoneAlt className="text-[#C0C0C0]" />
              <Typography variant="body1">+00 123 456 789</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default CheckAvailability;
