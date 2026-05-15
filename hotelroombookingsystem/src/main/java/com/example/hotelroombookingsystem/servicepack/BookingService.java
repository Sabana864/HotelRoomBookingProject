package com.example.hotelroombookingsystem.servicepack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotelroombookingsystem.entitypack.Booking;
import com.example.hotelroombookingsystem.repopack.BookingRepo;

@Service
public class BookingService {

    @Autowired
    BookingRepo bookingRepo;


    public List<Booking> fetchBookingData() {
        return bookingRepo.findAll();
    }


    public Booking createBookingDetails(Booking data) {
        return bookingRepo.save(data);
    }

    public String updateBookingData(Long bookingId, Booking data) {
        if (bookingRepo.existsById(bookingId)) {
            // data.setId(bookingId); // ensure correct id
            bookingRepo.save(data);
            return "Booking data updated successfully";
        } else {
            return "Booking data not found, update failed";
        }
    }

    public String deleteBookingData(Long bookingId) {
        if (bookingRepo.existsById(bookingId)) {
            bookingRepo.deleteById(bookingId);
            return bookingId + " Booking data deleted successfully";
        } else {
            return bookingId + " Booking data not found";
        }
    }
}
