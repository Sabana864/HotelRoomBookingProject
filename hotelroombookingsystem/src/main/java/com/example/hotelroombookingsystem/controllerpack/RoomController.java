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

import com.example.hotelroombookingsystem.entitypack.Room;
import com.example.hotelroombookingsystem.servicepack.RoomService;

@RestController
public class RoomController {

    @Autowired
    private RoomService roomService;

    @PostMapping("/createroom")
    public Room createRoom(@RequestBody Room data) {
        return roomService.createRoom(data);
    }

    @GetMapping("/fetchrooms")
    public List<Room> fetchRooms() {
        return roomService.fetchAllRooms();
    }

    @PutMapping("/updateroom/{id}")
    public String updateRoom(@PathVariable Long id, @RequestBody Room data) {
        return roomService.updateRoom(id, data);
    }

    @DeleteMapping("/deleteroom/{id}")
    public String deleteRoom(@PathVariable Long id) {
        return roomService.deleteRoom(id);
    }
}
