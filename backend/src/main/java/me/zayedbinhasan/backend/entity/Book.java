package me.zayedbinhasan.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 50, nullable = false)
    private String title;

    @Column(length = 50)
    private String author;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = true)
    private int copies;

    @Column(nullable = true)
    private int copiesAvailable;

    @Column(length = 15)
    private String category;

    @Column(columnDefinition = "TEXT")
    private String img;
}
