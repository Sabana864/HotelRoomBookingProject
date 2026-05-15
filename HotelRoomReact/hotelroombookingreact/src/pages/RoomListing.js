import { Grid, Container } from "@mui/material";
import RoomCard from "../components/RoomCard";
import rooms from "../mock/rooms.json"; // mock data

const RoomListing = () => {
  return (
    <Container sx={{ py: 6 }}>
      <Grid container spacing={4}>
        {rooms.map((room, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <RoomCard room={room} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default RoomListing;
