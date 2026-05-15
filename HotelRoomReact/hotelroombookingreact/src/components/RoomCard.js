import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const RoomCard = ({ id, name, price, image }) => {
  return (
    <Box
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        background: "linear-gradient(145deg, #1a1a1a, #2b2b2b)",
        boxShadow: "0 5px 20px rgba(0,0,0,0.8)",
        transition: "transform 0.4s ease, box-shadow 0.4s ease",
        height: "100%", // ensures cards stretch uniformly in grid
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: "0 10px 40px rgba(192,192,192,0.6)",
        },
      }}
    >
      {/* Image */}
      <Box sx={{ position: "relative" }}>
        <img
          src={`/images/${image}.jpg`}
          alt={name}
          style={{
            width: "100%",
            height: "240px",
            objectFit: "cover",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            bgcolor: "#C0C0C0",
            color: "#000",
            px: 1.5,
            py: 0.5,
            borderRadius: "6px",
            fontWeight: "bold",
            fontSize: "0.85rem",
          }}
        >
          ${price}/night
        </Box>
      </Box>

      {/* Content */}
      <Box
        sx={{
          p: 3,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexGrow: 1, // makes content fill evenly
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: "bold",
            color: "#fff",
            mb: 2,
          }}
        >
          {name}
        </Typography>

        <Button
          component={Link}
          to={`/rooms/${id}`}
          variant="outlined"
          sx={{
            borderColor: "#C0C0C0",
            color: "#C0C0C0",
            borderRadius: "25px",
            px: 3,
            py: 0.8,
            fontWeight: "bold",
            mt: "auto", // pushes button to bottom
            "&:hover": {
              bgcolor: "#C0C0C0",
              color: "#000",
              boxShadow: "0 0 15px #C0C0C0",
            },
          }}
        >
          View Details
        </Button>
      </Box>
    </Box>
  );
};

export default RoomCard;
