import React from "react";
import { Container, Grid, Typography } from "@mui/material";
import RoomCard from "../components/RoomCard";

const rooms = [
  {
    id: 1,
    name: "Deluxe King Bed",
    price: 590,
    image: "room1",
  },
  {
    id: 2,
    name: "Exclusive Deluxe",
    price: 680,
    image: "room2",
  },
  {
    id: 3,
    name: "Family Suite",
    price: 750,
    image: "room3",
  },
  {
    id: 4,
    name: "Twin Bed Room",
    price: 480,
    image: "room4",
  },
  {
    id: 5,
    name: "King Bed Exclusive",
    price: 820,
    image: "room5",
  },
  {
    id: 6,
    name: "Twin King Bed",
    price: 650,
    image: "room6",
  },
  {
    id: 7,
    name: "Presidential Suite",
    price: 1500,
    image: "room7",
  },
  {
    id: 8,
    name: "Executive Suite",
    price: 980,
    image: "room8",
  },
  {
    id: 9,
    name: "Ocean View Room",
    price: 720,
    image: "room9",
  },
  {
    id: 10,
    name: "Luxury Penthouse",
    price: 2000,
    image: "room10",
  },
  {
    id: 11,
    name: "Honeymoon Suite",
    price: 1100,
    image: "room11",
  },
  {
    id: 12,
    name: "Garden Villa",
    price: 1350,
    image: "room12",
  },
];

const Rooms = () => {
  return (
    <Container sx={{ py: 10 }}>
      <Typography
        variant="h4"
        align="center"
        sx={{
          fontWeight: "bold",
          mb: 6,
          fontFamily: "'Georgia', serif",
          color: "#0e0e0e",
          letterSpacing: 1,
        }}
      >
        Featured Rooms & Suites
      </Typography>

      <Grid container spacing={4}>
        {rooms.map((room) => (
          <Grid item xs={12} sm={6} md={4} key={room.id}>
            <RoomCard {...room} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Rooms;
