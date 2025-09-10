package me.zayedbinhasan.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.util.Date;

@Entity
@Data
@Table(name = "review")
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 50)
    private String userEmail;

    @CreationTimestamp
    @Column(updatable = false, insertable = false)
    private Date date;

    @Column(precision = 3, scale = 2, nullable = true)
    private BigDecimal rating;

    @ManyToOne(fetch = FetchType.LAZY)
    private Book book;

    @Column(columnDefinition = "TEXT")
    private String reviewDescription;
}
