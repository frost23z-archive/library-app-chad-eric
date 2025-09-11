package me.zayedbinhasan.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Data
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 50)
    private String userEmail;

    @Column(length = 10, updatable = false)
    private String date = LocalDate.now().toString();

    @Column(precision = 3, scale = 2, nullable = true)
    private BigDecimal rating;

    @ManyToOne(fetch = FetchType.LAZY)
    private Book book;

    @Column(columnDefinition = "TEXT")
    private String reviewDescription;
}
