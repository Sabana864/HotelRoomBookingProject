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

import com.example.hotelroombookingsystem.entitypack.Booking;
import com.example.hotelroombookingsystem.servicepack.BookingService;

@RestController
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping("/createbooking")
    public Booking createBooking(@RequestBody Booking data) {
        return bookingService.createBookingDetails(data);
    }

    @GetMapping("/fetchbookings")
    public List<Booking> fetchBookings() {
        return bookingService.fetchBookingData();
    }

    @PutMapping("/updatebookingbyid/{id}")
    public String updateBooking(@PathVariable Long id, @RequestBody Booking data) {
        return bookingService.updateBookingData(id, data);
    }

    @DeleteMapping("/deletebookingbyid/{id}")
    public String deleteBooking(@PathVariable Long id) {
        return bookingService.deleteBookingData(id);
    }

}
