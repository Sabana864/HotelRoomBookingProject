// src/pages/Home.js
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CustReviews from "../components/CustReviews.js";
// import Footer from "./components/Footer";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
} from "@mui/material";
import { Hotel, MonetizationOn, SupportAgent } from "@mui/icons-material";
import AboutUs from "../components/AboutUs";

const Home = () => {
  const rooms = [
    { id: 1, name: "Deluxe Room", price: 120, image: "room1" },
    { id: 2, name: "Suite", price: 200, image: "room2" },
    { id: 3, name: "Standard Room", price: 90, image: "room3" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade: true,
  };

  return (
    <>
      {/* Hero Carousel Section */}
      <Box sx={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        <Slider {...settings}>
          <div>
            <img
              src="/images/hotel1.jpg"
              alt="Luxury Hotel"
              style={{
                width: "100%",
                height: "100vh",
                objectFit: "cover",
              }}
            />
          </div>
          <div>
            <img
              src="/images/hotel2.jpg"
              alt="Modern Room"
              style={{
                width: "100%",
                height: "100vh",
                objectFit: "cover",
              }}
            />
          </div>
          <div>
            <img
              src="/images/hotel3.jpg"
              alt="Resort View"
              style={{
                width: "100%",
                height: "100vh",
                objectFit: "cover",
              }}
            />
          </div>
        </Slider>

        {/* Overlay and Welcome Text */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(0,0,0,0.4)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            px: 2,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: "bold",
              color: "#fffffcff",
              fontFamily: "'Georgia', serif",
              mb: 2,
              textShadow: "2px 2px 8px rgba(255, 254, 254, 0.7)",
            }}
          >
            Welcome to LuxuryStay
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "white",
              maxWidth: 600,
              fontFamily: "'Georgia', serif",
              mb: 4,
              textShadow: "1px 1px 6px rgba(0,0,0,0.7)",
            }}
          >
            Book your perfect stay with comfort and luxury at unbeatable prices.
          </Typography>
          <Button
            href = "/rooms"
            variant="contained"
            color="secondary"
            sx={{
              fontWeight: "bold",
              px: 4,
              py: 1.5,
              bgcolor: "#090809ff",
              "&:hover": {
                bgcolor: "transparent",
                border: "2px solid #f9f8f5ff",
              },
            }}
          >
            EXPLORE NOW
          </Button>
        </Box>
      </Box>
        <AboutUs/>
      {/* Featured Rooms Section */}
      <Container
        sx={{
          my: 10,
          py: 8,
          borderRadius: 4,
          backgroundColor: "#f8f8f8",
          boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          sx={{
            fontWeight: "900",
            mb: 6,
            color: "#0e0e0eff",
            fontFamily: "'Georgia', serif",
            letterSpacing: 2,
          }}
        >
          Featured Rooms
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 4,
            flexWrap: "nowrap",
          }}
        >
          {rooms.map((room) => (
            <Box
              key={room.id}
              sx={{
                flex: "1 1 0",
                maxWidth: "380px",
                borderRadius: 3,
                overflow: "hidden",
                background: "linear-gradient(145deg, #0d0d0d, #1f1f1f)",
                boxShadow: "0 5px 20px rgba(0,0,0,0.8)",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 10px 40px rgba(244, 243, 241, 0.77)",
                },
              }}
            >
              {/* Image */}
              <Box sx={{ position: "relative" }}>
                <img
                  src={`/images/${room.image}.jpg`}
                  alt={room.name}
                  style={{
                    width: "100%",
                    height: "260px",
                    objectFit: "cover",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.1))",
                  }}
                />
              </Box>

              {/* Content */}
              <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: "bold",
                    color: "#fff",
                  }}
                >
                  {room.name}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: "#f6f4f4ff",
                    fontWeight: "500",
                    mb: 2,
                  }}
                >
                  ${room.price} / night
                </Typography>
                <Button
                  variant="outlined"
                  sx={{
                    borderColor: "#f9f8f5ff",
                    color: "#f9f5f5ff",
                    px: 4,
                    py: 1,
                    fontWeight: "bold",
                    "&:hover": {
                      bgcolor: "#e2e1d7ff",
                      color: "#000",
                      boxShadow: "0 0 15px #efefebff",
                    },
                  }}
                >
                  Book Now
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Why Choose Us Section */}
<Box
  sx={{
    background: "linear-gradient(135deg, #e0e0e0, #f7f0f0ff)",
    py: 10,
  }}
>
  <Container maxWidth="lg">
    <Typography
      variant="h4"
      gutterBottom
      align="center"
      sx={{
        fontWeight: "900",
        color: "#111",
        mb: 6,
        fontFamily: "'Georgia', serif",
        letterSpacing: 2,
      }}
    >
      Why Choose Us?
    </Typography>

    <Grid container spacing={4} justifyContent="center">
      {[
        {
          icon: <Hotel sx={{ fontSize: 60 }} />,
          title: "Luxury & Comfort",
          desc: "Experience world-class comfort with modern facilities.",
        },
        {
          icon: <MonetizationOn sx={{ fontSize: 60 }} />,
          title: "Best Prices",
          desc: "Enjoy premium luxury at competitive, affordable rates.",
        },
        {
          icon: <SupportAgent sx={{ fontSize: 60 }} />,
          title: "24/7 Support",
          desc: "Round-the-clock assistance to make your stay hassle-free.",
        },
      ].map((feature, i) => (
        <Grid item xs={12} sm={6} md={4} key={i}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              background: "rgba(0, 0, 0, 0.7)",
              backdropFilter: "blur(8px)",
              textAlign: "center",
              p: 4,
              boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-10px)",
                boxShadow: "0 15px 40px rgba(0, 0, 0, 0.83)",
              },
              "&:hover .icon": {
                filter:
                  "drop-shadow(0 0 6px #C0C0C0) drop-shadow(0 0 12px #C0C0C0) drop-shadow(0 0 18px black)",
                color: "#C0C0C0",
              },
            }}
          >
            <Box
              className="icon"
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "#999", // default silver-gray
                transition: "all 0.4s ease",
              }}
            >
              {feature.icon}
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#C0C0C0",
                mt: 2,
                mb: 1,
              }}
            >
              {feature.title}
            </Typography>
            <Typography variant="body2" sx={{ color: "#ddd" }}>
              {feature.desc}
            </Typography>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
</Box>
<CustReviews />
    </>
  );
};

export default Home;
