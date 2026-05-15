package com.example.hotelroombookingsystem.servicepack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotelroombookingsystem.entitypack.User;
import com.example.hotelroombookingsystem.repopack.UserRepo;

@Service
public class UserService {

    @Autowired
    UserRepo usRepo;

    // Read all
    public List<User> fetchUserData() {
        return usRepo.findAll();
    }

    // Create
    public User createUserDetails(User data) {
        return usRepo.save(data);
    }

    // Update
    public String updateUserData(Long userId, User data) {
        if (usRepo.existsById(userId)) {
            usRepo.save(data);
            return "User data updated successfully";
        } else {
            return "User data not found, update failed";
        }
    }

    // Delete
    public String deleteUserData(Long userId) {
        if (usRepo.existsById(userId)) {
            usRepo.deleteById(userId);
            return userId + " User data deleted successfully";
        } else {
            return userId + " User data not found";
        }
    }
}
