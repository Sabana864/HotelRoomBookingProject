import React from "react";
import { Container, Box, Typography, Button, Grid } from "@mui/material";

const gallery = [
  { id: 1, image: "/images/lobby.jpg", title: "Grand Lobby" },
  { id: 2, image: "/images/dining.jpg", title: "Fine Dining" },
  { id: 3, image: "/images/spa.jpg", title: "Luxury Spa" },
  { id: 4, image: "/images/pool.jpg", title: "Infinity Pool" },
  { id: 5, image: "/images/bar.jpg", title: "Signature Bar" },
  { id: 6, image: "/images/view.jpg", title: "City & Ocean View" },
];

const AboutPage = () => {
  return (
    <Box
      sx={{
        bgcolor: "#1a1a1a",
        color: "#C0C0C0",
        minHeight: "100vh",
        py: 10,
      }}
    >
      {/* make container full width but add padding */}
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 4, md: 8 } }}>
        {/* Title */}
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: "bold",
            mb: 5,
            fontFamily: "'Playfair Display', serif",
            color: "#fff",
          }}
        >
          About Our Hotel
        </Typography>

        {/* Section 1 */}
        <Typography
          variant="h6"
          sx={{ mb: 3, fontWeight: "bold", color: "#f8f4f4ff" }}
        >
          Who We Are
        </Typography>
        <Typography variant="body1" sx={{ mb: 5, lineHeight: 1.8 }}>
          Our hotel is more than just a place to stay—it’s an experience. With
          elegant interiors, state-of-the-art amenities, and a commitment to
          world-class hospitality, we provide comfort and luxury for both
          leisure and business travelers.
        </Typography>

        {/* Section 2 */}
        <Typography
          variant="h6"
          sx={{ mb: 3, fontWeight: "bold", color: "#faf7f7ff" }}
        >
          Our Vision
        </Typography>
        <Typography variant="body1" sx={{ mb: 5, lineHeight: 1.8 }}>
          We aim to redefine hospitality by blending modern elegance with warm,
          personalized service. Whether it’s a family vacation, a romantic
          getaway, or a corporate trip, we ensure your stay is unforgettable.
        </Typography>

        {/* Section 3 */}
        <Typography
          variant="h6"
          sx={{ mb: 3, fontWeight: "bold", color: "#f1eeeeff" }}
        >
          Why Choose Us?
        </Typography>
        <Typography variant="body1" sx={{ mb: 5, lineHeight: 1.8 }}>
          ✓ Luxurious Rooms & Suites <br />
          ✓ Fine Dining Restaurants <br />
          ✓ Spa & Wellness Center <br />
          ✓ Panoramic City & Ocean Views <br />
          ✓ 24/7 Personalized Guest Services
        </Typography>

        {/* Gallery Section */}
        <Typography
          variant="h5"
          align="center"
          sx={{
            fontWeight: "bold",
            mb: 4,
            color: "#fff",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Explore Our Spaces
        </Typography>

        {/* Force 3 cards per row on desktop */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          {gallery.map((item,index) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}sx={{ ml: index % 3 === 0 ? { xs: 0, md: 11 } : 0}}>
              <Box
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.7)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 30px rgba(192,192,192,0.5)",
                  },
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "100%", height: "250px", objectFit: "cover" }}
                />
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{ py: 2, bgcolor: "#2b2b2b", color: "#C0C0C0" }}
                >
                  {item.title}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Call to Action */}
        <Box sx={{ textAlign: "center", mt: 6 }}>
          <Button
            href="/rooms"
            variant="contained"
            sx={{
              bgcolor: "#C0C0C0",
              color: "#000",
              fontWeight: "bold",
              px: 4,
              py: 1.2,
              borderRadius: "30px",
              "&:hover": {
                bgcolor: "#999",
                color: "#fff",
                boxShadow: "0 0 20px #C0C0C0",
              },
            }}
          >
            Explore Our Rooms
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutPage;
