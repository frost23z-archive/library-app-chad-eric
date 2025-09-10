package me.zayedbinhasan.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 50)
    private String userEmail;

    @Column(length = 50)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String question;

    @Column(length = 50)
    private String adminEmail;

    @Column(columnDefinition = "TEXT")
    private String response;

    @Column(nullable = false)
    private Boolean closed = false;
}
