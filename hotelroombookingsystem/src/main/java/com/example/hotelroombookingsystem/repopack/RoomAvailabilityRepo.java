package com.example.hotelroombookingsystem.repopack;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.hotelroombookingsystem.entitypack.RoomAvailability;

@Repository
public interface RoomAvailabilityRepo extends JpaRepository<RoomAvailability,Long>{

}
