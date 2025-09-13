package me.zayedbinhasan.backend.model;

import java.math.BigDecimal;

public record ReviewResponse(
        Long id,
        String userEmail,
        String date,
        BigDecimal rating,
        Long bookId,
        String reviewDescription
) {}
