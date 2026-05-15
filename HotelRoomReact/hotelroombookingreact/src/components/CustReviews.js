// src/components/CustReviews.js
import React from "react";
import { Container, Typography, Box, Card, CardContent, Avatar } from "@mui/material";

const reviews = [
  {
    id: 1,
    name: "Sophia Carter",
    text: "An unforgettable luxury experience. The rooms were spotless, and the staff treated us like royalty.",
    avatar: "/images/guest1.jpg",
  },
  {
    id: 2,
    name: "Liam Johnson",
    text: "I loved the elegant design and comfort. The booking process was seamless and easy.",
    avatar: "/images/guest2.jpg",
  },
  {
    id: 3,
    name: "Emma Wilson",
    text: "The perfect blend of elegance and comfort. Can’t wait to return!",
    avatar: "/images/guest3.jpg",
  },
];

export default function CustReviews() {
  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #f8f8f8, #e9e4da)", // white + sandal
        py: 8,
        mt: 8,
      }}
    >
      <Container>
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: "900",
            mb: 6,
            color: "#0e0e0e",
            fontFamily: "'Georgia', serif",
            letterSpacing: 2,
          }}
        >
          Guest Reviews
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 4,
            flexWrap: "wrap",
          }}
        >
          {reviews.map((review) => (
            <Card
              key={review.id}
              sx={{
                flex: "1 1 0",
                maxWidth: 350,
                borderRadius: 3,
                background: "rgba(0, 0, 0, 0.75)",
                color: "#fff",
                boxShadow: "0 6px 25px rgba(0,0,0,0.5)",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 12px 40px rgba(244,243,241,0.77)",
                },
              }}
            >
              <CardContent sx={{ textAlign: "center", p: 4 }}>
                <Avatar
                  src={review.avatar}
                  alt={review.name}
                  sx={{
                    width: 70,
                    height: 70,
                    mb: 2,
                    mx: "auto",
                    border: "2px solid #f9f8f5ff",
                  }}
                />
                <Typography
                  variant="body1"
                  sx={{ fontStyle: "italic", mb: 2 }}
                >
                  “{review.text}”
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: "bold",
                    color: "#C0C0C0",
                    fontFamily: "'Georgia', serif",
                  }}
                >
                  {review.name}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
