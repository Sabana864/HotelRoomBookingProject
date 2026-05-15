package com.example.hotelroombookingsystem.converterpack;

import java.util.HashMap;
import java.util.Map;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter
public class AmenitiesConverter implements AttributeConverter<Map<String, Boolean>, String> {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(Map<String, Boolean> amenities) {
        try {
            return objectMapper.writeValueAsString(amenities);
        } catch (Exception e) {
            return "{}";
        }
    }

    @Override
    public Map<String, Boolean> convertToEntityAttribute(String json) {
        try {
            return objectMapper.readValue(json, new TypeReference<Map<String, Boolean>>() {});
        } catch (Exception e) {
            return new HashMap<>();
        }
    }
}
