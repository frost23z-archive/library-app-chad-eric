package me.zayedbinhasan.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Checkout {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 50)
    private String userEmail;

    @Column(length = 30, updatable = false)
    private String checkoutDate;

    @Column(length = 50)
    private String returnDate;

    @ManyToOne
    private Book book;
}
