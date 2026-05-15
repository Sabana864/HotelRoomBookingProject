package com.example.hotelroombookingsystem.servicepack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotelroombookingsystem.entitypack.Room;
import com.example.hotelroombookingsystem.repopack.RoomRepo;

@Service
public class RoomService {

   @Autowired
    private RoomRepo roomRepo;

    // Create
    public Room createRoom(Room data) {
        return roomRepo.save(data);
    }

    // Read all
    public List<Room> fetchAllRooms() {
        return roomRepo.findAll();
    }

    // Update
    public String updateRoom(Long id, Room data) {
        if (roomRepo.existsById(id)) {
            data.setId(id); // ensure same ID is updated
            roomRepo.save(data);
            return "Room updated successfully";
        } else {
            return "Room not found, update failed";
        }
    }

    // Delete
    public String deleteRoom(Long id) {
        if (roomRepo.existsById(id)) {
            roomRepo.deleteById(id);
            return "Room deleted successfully";
        } else {
            return "Room not found";
        }
    }
}
