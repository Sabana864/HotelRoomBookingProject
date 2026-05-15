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

import com.example.hotelroombookingsystem.entitypack.User;
import com.example.hotelroombookingsystem.servicepack.UserService;

@RestController
public class UserController {

    @Autowired
    private UserService userService;
    
    @PostMapping("/createuserdata")
    public User createUser(@RequestBody User data) {
        return userService.createUserDetails(data);
    }

    @GetMapping("/fetchuserdata")
    public List<User> fetchUsers() {
        return userService.fetchUserData();
    }

    @PutMapping("/updateuserbyid/{id}")
    public String updateUser(@PathVariable Long id, @RequestBody User data) {
        return userService.updateUserData(id, data);
    }

    @DeleteMapping("/deleteuserbyid/{id}")
    public String deleteUser(@PathVariable Long id) {
        return userService.deleteUserData(id);
    }
}
