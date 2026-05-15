// src/pages/Register.js
import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link } from "react-router-dom";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "linear-gradient(to right, #0a0a0a, #1a1a1a)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 6,
          borderRadius: "16px",
          maxWidth: 480,
          width: "100%",
          textAlign: "center",
          bgcolor: "rgba(15, 15, 15, 0.95)",
          border: "1px solid #2c2c2c",
          boxShadow: "0 0 25px rgba(192,192,192,0.25)",
        }}
      >
        {/* Title */}
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: "bold",
            color: "#c0c0c0",
            mb: 1,
          }}
        >
          Create Account
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{ color: "#aaa", mb: 4, fontSize: "0.95rem" }}
        >
          Join LuxuryStay and start your journey with us.
        </Typography>

        {/* Full Name */}
        <TextField
          fullWidth
          label="Full Name"
          variant="outlined"
          sx={{
            mb: 3,
            "& .MuiInputBase-root": {
              color: "#fff",
              bgcolor: "#1a1a1a",
            },
            "& .MuiInputLabel-root": { color: "#aaa" },
            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#444" },
            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#c0c0c0" },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#c0c0c0",
              boxShadow: "0 0 8px #c0c0c0",
            },
          }}
        />

        {/* Email */}
        <TextField
          fullWidth
          label="Email Address"
          variant="outlined"
          sx={{
            mb: 3,
            "& .MuiInputBase-root": {
              color: "#fff",
              bgcolor: "#1a1a1a",
            },
            "& .MuiInputLabel-root": { color: "#aaa" },
            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#444" },
            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#c0c0c0" },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#c0c0c0",
              boxShadow: "0 0 8px #c0c0c0",
            },
          }}
        />

        {/* Password */}
        <TextField
          fullWidth
          label="Password"
          type={showPassword ? "text" : "password"}
          variant="outlined"
          sx={{
            mb: 3,
            "& .MuiInputBase-root": {
              color: "#fff",
              bgcolor: "#1a1a1a",
            },
            "& .MuiInputLabel-root": { color: "#aaa" },
            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#444" },
            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#c0c0c0" },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#c0c0c0",
              boxShadow: "0 0 8px #c0c0c0",
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  sx={{ color: "#c0c0c0" }}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Confirm Password */}
        <TextField
          fullWidth
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          variant="outlined"
          sx={{
            mb: 3,
            "& .MuiInputBase-root": {
              color: "#fff",
              bgcolor: "#1a1a1a",
            },
            "& .MuiInputLabel-root": { color: "#aaa" },
            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#444" },
            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#c0c0c0" },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#c0c0c0",
              boxShadow: "0 0 8px #c0c0c0",
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  edge="end"
                  sx={{ color: "#c0c0c0" }}
                >
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Register Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 2,
            bgcolor: "#c0c0c0",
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
          Register
        </Button>

        {/* Links */}
        <Box sx={{ mt: 3 }}>
          <Typography
            variant="body2"
            sx={{ color: "#aaa" }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#c0c0c0",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Login here
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Register;
