import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
} from "@mui/material";

// MUI Icons for amenities
import WifiIcon from "@mui/icons-material/Wifi";
import TvIcon from "@mui/icons-material/Tv";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import LocalBarIcon from "@mui/icons-material/LocalBar";
import HotTubIcon from "@mui/icons-material/HotTub";
import BalconyIcon from "@mui/icons-material/Balcony";
import WorkIcon from "@mui/icons-material/Work";
import PoolIcon from "@mui/icons-material/Pool";
import SpaIcon from "@mui/icons-material/Spa";
import RestaurantIcon from "@mui/icons-material/Restaurant";

const amenityIcons = {
  "Free Wi-Fi": <WifiIcon fontSize="small" />,
  "Wi-Fi": <WifiIcon fontSize="small" />,
  "Smart TV": <TvIcon fontSize="small" />,
  "Air Conditioning": <AcUnitIcon fontSize="small" />,
  "Mini Bar": <LocalBarIcon fontSize="small" />,
  Jacuzzi: <HotTubIcon fontSize="small" />,
  Balcony: <BalconyIcon fontSize="small" />,
  "Work Desk": <WorkIcon fontSize="small" />,
  "Conference Area": <WorkIcon fontSize="small" />,
  "Rooftop Terrace": <PoolIcon fontSize="small" />,
  "Private Garden": <SpaIcon fontSize="small" />,
  "Outdoor Seating": <RestaurantIcon fontSize="small" />,
};

const rooms = [
  {
    id: 1,
    name: "Deluxe King Bed",
    price: 590,
    image: "room1",
    desc: "A luxurious king-size bed with modern interior and breathtaking city views.",
    capacity: "2 Adults",
    size: "400 sq. ft",
    bed: "1 King Bed",
    amenities: ["Free Wi-Fi", "Smart TV", "Air Conditioning", "Mini Bar"],
  },
  {
    id: 2,
    name: "Exclusive Deluxe",
    price: 680,
    image: "room2",
    desc: "Spacious deluxe room with premium amenities and ultimate comfort.",
    capacity: "2 Adults + 1 Child",
    size: "450 sq. ft",
    bed: "1 King Bed",
    amenities: ["Free Wi-Fi", "Smart TV", "Mini Bar", "Balcony"],
  },
  {
    id: 3,
    name: "Family Suite",
    price: 750,
    image: "room3",
    desc: "Perfect for families with a large living area, cozy bedding, and a relaxing vibe.",
    capacity: "4 Guests",
    size: "600 sq. ft",
    bed: "2 Queen Beds",
    amenities: ["Free Wi-Fi", "Smart TV", "Mini Bar", "Kitchenette"],
  },
  {
    id: 4,
    name: "Twin Bed Room",
    price: 480,
    image: "room4",
    desc: "Modern twin room ideal for sharing without compromising on style.",
    capacity: "2 Guests",
    size: "350 sq. ft",
    bed: "2 Twin Beds",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Work Desk", "Smart TV"],
  },
  {
    id: 5,
    name: "King Bed Exclusive",
    price: 820,
    image: "room5",
    desc: "Elegant king suite with panoramic views, luxury interiors, and private balcony.",
    capacity: "2 Adults",
    size: "500 sq. ft",
    bed: "1 King Bed",
    amenities: ["Free Wi-Fi", "Smart TV", "Balcony", "Mini Bar", "Jacuzzi"],
  },
  {
    id: 6,
    name: "Twin King Bed",
    price: 650,
    image: "room6",
    desc: "Spacious twin king beds with a relaxing atmosphere for groups and families.",
    capacity: "4 Guests",
    size: "550 sq. ft",
    bed: "2 King Beds",
    amenities: ["Free Wi-Fi", "Smart TV", "Air Conditioning", "Mini Bar"],
  },
  {
    id: 7,
    name: "Presidential Suite",
    price: 1500,
    image: "room7",
    desc: "Experience ultimate luxury with a private lounge, dining area, and premium services.",
    capacity: "4 Guests",
    size: "1200 sq. ft",
    bed: "1 King Bed + Lounge",
    amenities: ["Private Lounge", "Butler Service", "Jacuzzi", "Smart TV", "Mini Bar"],
  },
  {
    id: 8,
    name: "Executive Suite",
    price: 980,
    image: "room8",
    desc: "Designed for business travelers with a stylish workspace and high-end facilities.",
    capacity: "2 Adults",
    size: "600 sq. ft",
    bed: "1 King Bed",
    amenities: ["Wi-Fi", "Work Desk", "Conference Area", "Smart TV", "Mini Bar"],
  },
  {
    id: 9,
    name: "Ocean View Room",
    price: 720,
    image: "room9",
    desc: "Wake up to stunning ocean views, private balcony, and modern decor.",
    capacity: "2 Adults",
    size: "480 sq. ft",
    bed: "1 King Bed",
    amenities: ["Ocean View", "Balcony", "Wi-Fi", "Smart TV", "Mini Bar"],
  },
  {
    id: 10,
    name: "Luxury Penthouse",
    price: 2000,
    image: "room10",
    desc: "A grand penthouse suite with rooftop terrace, jacuzzi, and unmatched privacy.",
    capacity: "6 Guests",
    size: "2000 sq. ft",
    bed: "2 King Beds + Lounge",
    amenities: ["Rooftop Terrace", "Jacuzzi", "Private Bar", "Wi-Fi", "Smart TV"],
  },
  {
    id: 11,
    name: "Honeymoon Suite",
    price: 1100,
    image: "room11",
    desc: "Romantic getaway suite featuring a jacuzzi, champagne service, and city views.",
    capacity: "2 Adults",
    size: "700 sq. ft",
    bed: "1 King Bed",
    amenities: ["Jacuzzi", "Champagne Service", "Balcony", "Smart TV", "Mini Bar"],
  },
  {
    id: 12,
    name: "Garden Villa",
    price: 1350,
    image: "room12",
    desc: "Private villa surrounded by lush gardens, with outdoor seating and serene vibes.",
    capacity: "4 Guests",
    size: "1500 sq. ft",
    bed: "2 King Beds",
    amenities: ["Private Garden", "Outdoor Seating", "Wi-Fi", "Smart TV", "Mini Bar"],
  },
];


const RoomDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const room = rooms.find((r) => r.id.toString() === id);

  if (!room) {
    return (
      <Typography
        variant="h5"
        sx={{ color: "#fff", textAlign: "center", mt: 10 }}
      >
        Room not found
      </Typography>
    );
  }

  return (
    <Container sx={{ py: 14, color: "#C0C0C0" }}>
      <Box
        sx={{
          display: "flex",
          gap: 5,
          flexWrap: "wrap",
          alignItems: "stretch", // ensures equal height
        }}
      >
        {/* Image */}
        <Box sx={{ flex: "1 1 50%" }}>
          <Box
            sx={{
              height: "100%",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 5px 20px rgba(0,0,0,0.7)",
            }}
          >
            <img
              src={`/images/${room.image}.jpg`}
              alt={room.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </Box>
        </Box>

        {/* Details */}
        <Box
          sx={{
            flex: "1 1 45%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            bgcolor: "#2b2b2b",
            p: 4,
            borderRadius: "12px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.7)",
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2, color: "#fff" }}>
              {room.name}
            </Typography>
            <Typography variant="h6" sx={{ mb: 2 }}>
              ${room.price} / night
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              {room.desc}
            </Typography>

            {/* Extra Room Details */}
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Capacity:</strong> {room.capacity}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Size:</strong> {room.size}
            </Typography>
            <Typography variant="body2" sx={{ mb: 3 }}>
              <strong>Bed Type:</strong> {room.bed}
            </Typography>

            {/* Amenities */}
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              Amenities
            </Typography>
            <Grid container spacing={1}>
              {room.amenities.map((amenity, index) => (
                <Grid
                  item
                  xs={6}
                  key={index}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  {amenityIcons[amenity] || null}
                  <Typography variant="body2">{amenity}</Typography>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Button
            variant="contained"
            sx={{
              mt: 4,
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
            onClick={() => navigate("/check-availability")}
          >
            Book Now
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default RoomDetails;
