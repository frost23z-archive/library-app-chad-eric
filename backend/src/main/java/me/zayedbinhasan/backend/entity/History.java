package me.zayedbinhasan.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class History {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 50)
    private String userEmail;

    @Column(length = 30, updatable = false)
    private String checkoutDate;

    @Column(length = 30)
    private String returnedDate;

    @Column(length = 50)
    private String title;

    @Column(length = 50)
    private String author;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String img;
}
