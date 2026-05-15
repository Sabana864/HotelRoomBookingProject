// src/components/Footer.js
import React from "react";
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import {
  Facebook,
  Instagram,
  Twitter,
  LinkedIn,
  YouTube,
} from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      sx={{
        bgcolor: "#0a0a0a",
        color: "#c0c0c0",
        pt: 12,
        pb: 6,
        px: { xs: 4, md: 14 },
      }}
    >
      {/* Brand */}
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: "bold",
            letterSpacing: 1,
            color: "#c0c0c0",
          }}
        >
          LuxuryStay
        </Typography>
        <Typography
          variant="subtitle2"
          sx={{
            fontSize: "0.9rem",
            letterSpacing: 2,
            color: "#f2f1eeff",
          }}
        >
          SINCE 2024
        </Typography>
      </Box>

      <Grid container spacing={8} justifyContent="space-between">
        {/* Subscribe */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: "bold",
              mb: 4,
              color: "#fff",
            }}
          >
            Subscribe To Receive Latest Offers
          </Typography>

          <Box sx={{ display: "flex", mb: 4 }}>
            <TextField
              placeholder="Enter Email"
              variant="outlined"
              size="small"
              fullWidth
              sx={{
                bgcolor: "#1a1a1a",
                input: { color: "#c0c0c0" },
                "& fieldset": { border: "none" },
                borderRadius: "6px 0 0 6px",
              }}
            />
            <Button
              variant="contained"
              sx={{
                bgcolor: "#c0c0c0",
                color: "#111",
                fontWeight: "bold",
                borderRadius: "0 6px 6px 0",
                px: 3,
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  bgcolor: "#111",
                  color: "#fff",
                  boxShadow: "0 0 15px #c0c0c0", // silver shine
                  textShadow: "0 0 8px #c0c0c0",
                },
              }}
            >
              SUBSCRIBE
            </Button>
          </Box>

          {/* Social Icons */}
          <Box sx={{ display: "flex", gap: 2 }}>
            {[<Facebook />, <Twitter />, <LinkedIn />, <YouTube />, <Instagram />].map(
              (icon, i) => (
                <IconButton
                  key={i}
                  sx={{
                    color: "#c0c0c0",
                    bgcolor: "#1a1a1a",
                    borderRadius: "50%",
                    width: 46,
                    height: 46,
                    transition: "all 0.3s ease-in-out",
                    "&:hover": {
                      color: "#fff",
                      boxShadow: "0 0 15px #c0c0c0", // silver glow
                      transform: "scale(1.1)",
                    },
                  }}
                >
                  {icon}
                </IconButton>
              )
            )}
          </Box>
        </Grid>

        {/* Useful Links */}
        <Grid item xs={6} md={2}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", mb: 3, color: "#fff" }}
          >
            Useful Links
          </Typography>
          {[
            "About Us",
            "Featured Rooms",
            "Best Services",
            "Request Booking",
            "Career",
            "FAQ",
          ].map((item, i) => (
            <Typography
              key={i}
              variant="body2"
              sx={{
                mb: 1.5,
                cursor: "pointer",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  color: "#c0c0c0",
                  textShadow: "0 0 10px #c0c0c0",
                },
              }}
            >
              → {item}
            </Typography>
          ))}
        </Grid>

        {/* Explore */}
        <Grid item xs={6} md={2}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", mb: 3, color: "#fff" }}
          >
            Explore
          </Typography>
          {[
            "All Offers",
            "Our Rooms",
            "Gallery",
            "Client Reviews",
            "Neighborhood",
            "Resort Pass",
          ].map((item, i) => (
            <Typography
              key={i}
              variant="body2"
              sx={{
                mb: 1.5,
                cursor: "pointer",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  color: "#c0c0c0",
                  textShadow: "0 0 10px #c0c0c0",
                },
              }}
            >
              → {item}
            </Typography>
          ))}
        </Grid>

        {/* Contact */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", mb: 3, color: "#fff" }}
          >
            Get In Touch
          </Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>
            📍 123 Luxury Lane, Paradise City, USA
          </Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>
            📞 +1 234 567 890 | +09 876 543 210
          </Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>
            ✉️ info@luxurystay.com | support@luxurystay.com
          </Typography>
          <Typography
            variant="body2"
            sx={{
              mt: 3,
              cursor: "pointer",
              color: "#f1f1f0ff",
              fontWeight: "bold",
              transition: "all 0.3s ease-in-out",
              "&:hover": {
                color: "#fff",
                textShadow: "0 0 15px #c0c0c0", // silver shine
              },
            }}
          >
            360° View The Hotel
          </Typography>
        </Grid>
      </Grid>

      {/* Bottom */}
      <Box
        sx={{ textAlign: "center", mt: 8, borderTop: "1px solid #333", pt: 3 }}
      >
        <Typography variant="body2" sx={{ color: "#888" }}>
          © {new Date().getFullYear()} LuxuryStay. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
