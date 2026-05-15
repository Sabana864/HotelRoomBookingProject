package com.example.hotelroombookingsystem.repopack;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.hotelroombookingsystem.entitypack.Room;

@Repository
public interface RoomRepo extends JpaRepository<Room,Long>{

}