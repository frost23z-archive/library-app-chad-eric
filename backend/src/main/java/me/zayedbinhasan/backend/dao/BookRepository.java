package me.zayedbinhasan.backend.dao;

import me.zayedbinhasan.backend.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book, Long> {
}
