// src/pages/Login.js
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

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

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
          maxWidth: 420,
          width: "100%",
          textAlign: "center",
          bgcolor: "rgba(15, 15, 15, 0.95)",
          border: "1px solid #2c2c2c",
          boxShadow: "0 0 20px rgba(192,192,192,0.2)",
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
          LuxuryStay
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{ color: "#aaa", mb: 4, fontSize: "0.95rem" }}
        >
          Welcome back! Please login to continue
        </Typography>

        {/* Email Input */}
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
            "& .MuiInputLabel-root": {
              color: "#aaa",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#444",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#c0c0c0",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#c0c0c0",
              boxShadow: "0 0 8px #c0c0c0",
            },
          }}
        />

        {/* Password Input */}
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
            "& .MuiInputLabel-root": {
              color: "#aaa",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#444",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#c0c0c0",
            },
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

        {/* Login Button */}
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
          Login
        </Button>

        {/* Links */}
        <Box sx={{ mt: 3 }}>
          <Typography
            variant="body2"
            sx={{ color: "#aaa", mb: 1, cursor: "pointer", "&:hover": { color: "#fff" } }}
          >
            Forgot Password?
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#aaa" }}
          >
            Don’t have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#c0c0c0",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Register here
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
