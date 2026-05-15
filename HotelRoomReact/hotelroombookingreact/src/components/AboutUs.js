// src/components/AboutUs.js
import React from "react";
import { Box, Grid, Typography, Button } from "@mui/material";

const AboutUs = () => {
  return (
    <Box
      sx={{
        py: 10,
        px: 2,
        background: "linear-gradient(135deg, #ffffff, #f5deb3)", // white + sandal background
        display: "flex",
        justifyContent: "center",
      }}
    >
      {/* Black Box Wrapper */}
      <Box
        sx={{
          backgroundColor: "#292929ff",
          color: "#fff",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
          maxWidth: 1200,
          width: "100%",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          overflow: "hidden",
          p: { xs: 3, md: 5 },
        }}
      >
        {/* LEFT CONTENT */}
        <Box
          sx={{
            flex: 1,
            pr: { md: 4 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: "bold",
              mb: 3,
              color: "#c0c0c0",
            }}
          >
            About LuxuryStay
          </Typography>

          <Typography
            variant="body1"
            sx={{ mb: 2, color: "#ddd", lineHeight: 1.7 }}
          >
            At LuxuryStay, we believe true luxury lies in the details. From
            elegant interiors to personalized hospitality, we craft unforgettable
            experiences for every guest.
          </Typography>

          <Typography
            variant="body1"
            sx={{ mb: 4, color: "#ddd", lineHeight: 1.7 }}
          >
            Our mission is to provide comfort, sophistication, and timeless
            memories for travelers from all around the world.
          </Typography>

          {/* Stats Row */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={4}>
              <Typography variant="h6" sx={{ fontWeight: "bold", color: "#c0c0c0" }}>
                290+
              </Typography>
              <Typography variant="body2" sx={{ color: "#aaa" }}>
                Luxury Rooms
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography variant="h6" sx={{ fontWeight: "bold", color: "#c0c0c0" }}>
                4.8+
              </Typography>
              <Typography variant="body2" sx={{ color: "#aaa" }}>
                Guest Rating
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography variant="h6" sx={{ fontWeight: "bold", color: "#c0c0c0" }}>
                128k+
              </Typography>
              <Typography variant="body2" sx={{ color: "#aaa" }}>
                Clients Happy
              </Typography>
            </Grid>
          </Grid>

          {/* Shining Button */}
          <Button
            href="/about"
            variant="contained"
            sx={{
              position: "relative",
              overflow: "hidden",
              bgcolor: "#c0c0c0",
              color: "#353434ff",
              fontWeight: "bold",
              px: 4,
              py: 1.3,
              borderRadius: "30px",
              alignSelf: "flex-start",
              "&:hover": {
                bgcolor: "#fff",
                color: "#4f4e4eff",
                boxShadow: "0 0 20px rgba(192,192,192,0.7)",
              },
              "&:before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: "-100%",
                width: "100%",
                height: "100%",
                background:
                  "linear-gradient(120deg, transparent, rgba(255,255,255,0.6), transparent)",
                transition: "0.5s",
              },
              "&:hover:before": {
                left: "100%",
              },
            }}
          >
            Learn More
          </Button>
        </Box>

        {/* RIGHT IMAGE */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src="/images/background.jpg"
            alt="About LuxuryStay"
            sx={{
              width: "95%", // Bigger size to cover most of right side
              maxWidth: 500,
              borderRadius: 3,
              boxShadow: "0 6px 20px rgba(0,0,0,0.6)",
              transition: "0.5s",
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: "0 0 20px #c0c0c0",
                border: "1px solid #c0c0c0",
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default AboutUs;
