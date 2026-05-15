package com.example.hotelroombookingsystem.repopack;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.hotelroombookingsystem.entitypack.Booking;

@Repository
public interface BookingRepo extends JpaRepository<Booking,Long>{

}