package com.example.hotelroombookingsystem.controllerpack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.hotelroombookingsystem.entitypack.RoomAvailability;
import com.example.hotelroombookingsystem.servicepack.RoomAvailabilityService;

@RestController
public class RoomAvailabilityController {

    @Autowired
    private RoomAvailabilityService availabilityService;

    @PostMapping("/create")
    public RoomAvailability createAvailability(@RequestBody RoomAvailability data) {
        return availabilityService.createAvailability(data);
    }

    @GetMapping("/fetch")
    public List<RoomAvailability> fetchAllAvailability() {
        return availabilityService.fetchAllAvailability();
    }

    @PutMapping("/update/{id}")
    public String updateAvailability(@PathVariable Long id, @RequestBody RoomAvailability data) {
        return availabilityService.updateAvailability(id, data);
    }
    
    @DeleteMapping("/delete/{id}")
    public String deleteAvailability(@PathVariable Long id) {
        return availabilityService.deleteAvailability(id);
    }
}
