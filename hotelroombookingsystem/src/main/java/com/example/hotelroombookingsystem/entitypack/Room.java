package com.example.hotelroombookingsystem.entitypack;

import java.util.Map;

import com.example.hotelroombookingsystem.converterpack.AmenitiesConverter;

import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "rooms")
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "room_number", nullable = false, unique = true)
    private String roomNumber;

    @Column(name = "room_type")
    private String roomType;

    private Integer capacity; // int 

    @Column(name = "price_per_night")
    private Double pricePerNight; // BigDecimal

    @Column(columnDefinition = "TEXT")
    private String description;

    @Convert(converter = AmenitiesConverter.class)
    @Column(columnDefinition = "JSON")
    private Map<String, Boolean> amenities;

    @Column(name = "image_urls", columnDefinition = "TEXT")
    private String imageUrls;
}
