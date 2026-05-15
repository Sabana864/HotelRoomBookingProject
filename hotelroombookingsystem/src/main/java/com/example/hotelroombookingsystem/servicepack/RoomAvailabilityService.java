package com.example.hotelroombookingsystem.servicepack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotelroombookingsystem.entitypack.RoomAvailability;
import com.example.hotelroombookingsystem.repopack.RoomAvailabilityRepo;

@Service
public class RoomAvailabilityService {

  @Autowired
    private RoomAvailabilityRepo availabilityRepo;

    // Create
    public RoomAvailability createAvailability(RoomAvailability data) {
        return availabilityRepo.save(data);
    }

    // Read all
    public List<RoomAvailability> fetchAllAvailability() {
        return availabilityRepo.findAll();
    }

    // Update
    public String updateAvailability(Long id, RoomAvailability data) {
        if (availabilityRepo.existsById(id)) {
            data.setId(id);  // ensure ID is set for update
            availabilityRepo.save(data);
            return "Room availability updated successfully";
        } else {
            return "Room availability not found, update failed";
        }
    }

    // Delete
    public String deleteAvailability(Long id) {
        if (availabilityRepo.existsById(id)) {
            availabilityRepo.deleteById(id);
            return "Room availability with ID " + id + " deleted successfully";
        } else {
            return "Room availability with ID " + id + " not found";
        }
    }
}
