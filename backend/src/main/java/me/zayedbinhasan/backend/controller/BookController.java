package me.zayedbinhasan.backend.controller;

import me.zayedbinhasan.backend.entity.Book;
import me.zayedbinhasan.backend.entity.History;
import me.zayedbinhasan.backend.service.BookService;
import me.zayedbinhasan.backend.model.ShelfCurrentLoansResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("http://localhost:5173")
@RestController
@RequestMapping("/api/books")
public class BookController {
    private final BookService bookService;

    @Autowired
    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping("/secure/currentloans/count")
    public int currentLoansCount(Authentication authentication) {
        String userEmail = authentication.getName();
        return bookService.currentLoansCount(userEmail);
    }

    @GetMapping("/secure/ischeckedout/byuser")
    public Boolean checkoutBookByUser(@RequestParam Long bookId, Authentication authentication) {
        String userEmail = authentication.getName();
        return bookService.checkoutBookByUser(userEmail, bookId);
    }

    @PutMapping("/secure/checkout")
    public Book checkoutBook(@RequestParam Long bookId, Authentication authentication) throws Exception {
        String userEmail = authentication.getName();
        return bookService.checkoutBook(userEmail, bookId);
    }

    @GetMapping("/secure/currentloans")
    public List<ShelfCurrentLoansResponse> currentLoans(Authentication authentication) throws Exception {
        String userEmail = authentication.getName();
        return bookService.currentLoans(userEmail);
    }

    @PutMapping("/secure/return")
    public ResponseEntity<String> returnBook(@RequestParam Long bookId, Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            bookService.returnBook(userEmail, bookId);
            return ResponseEntity.ok("Book returned successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error returning book: " + e.getMessage());
        }
    }

    @PutMapping("/secure/renew/loan")
    public ResponseEntity<String> renewLoan(@RequestParam Long bookId, Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            bookService.renewLoan(userEmail, bookId);
            return ResponseEntity.ok("Book loan renewed successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error renewing loan: " + e.getMessage());
        }
    }

    @GetMapping("/secure/readinghistory")
    public Page<History> readingHistory(Authentication authentication,
                                      @RequestParam(value = "page", defaultValue = "0") int page,
                                      @RequestParam(value = "size", defaultValue = "10") int size) {
        String userEmail = authentication.getName();
        Pageable pageable = PageRequest.of(page, size);
        return bookService.getReadingHistory(userEmail, pageable);
    }
}