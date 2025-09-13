package me.zayedbinhasan.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@RequiredArgsConstructor
public class Checkout {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NonNull
    @Column(length = 50)
    private String userEmail;

    @Column(length = 10, updatable = false)
    private String checkoutDate = LocalDate.now().toString();

    @NonNull
    @Column(length = 10)
    private String returnDate;

    @Column(name = "renewal_count", columnDefinition = "integer default 0")
    private int renewalCount = 0;

    @NonNull
    @ManyToOne
    private Book book;
}
