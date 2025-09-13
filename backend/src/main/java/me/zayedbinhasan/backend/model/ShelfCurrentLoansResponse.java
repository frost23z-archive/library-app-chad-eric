package me.zayedbinhasan.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import me.zayedbinhasan.backend.entity.Book;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ShelfCurrentLoansResponse {
    private Book book;
    private int daysLeft;
}