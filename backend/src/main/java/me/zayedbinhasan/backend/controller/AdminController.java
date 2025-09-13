package me.zayedbinhasan.backend.controller;

import me.zayedbinhasan.backend.entity.Message;
import me.zayedbinhasan.backend.model.AddBookRequest;
import me.zayedbinhasan.backend.model.AdminMessageResponse;
import me.zayedbinhasan.backend.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("http://localhost:5173")
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    @Autowired
    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PutMapping("/secure/increase/book/quantity")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> increaseBookQuantity(@RequestParam Long bookId, Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            adminService.increaseBookQuantity(userEmail, bookId);
            return ResponseEntity.ok("Book quantity increased successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error increasing book quantity: " + e.getMessage());
        }
    }

    @PutMapping("/secure/decrease/book/quantity")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> decreaseBookQuantity(@RequestParam Long bookId, Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            adminService.decreaseBookQuantity(userEmail, bookId);
            return ResponseEntity.ok("Book quantity decreased successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error decreasing book quantity: " + e.getMessage());
        }
    }

    @PostMapping("/secure/add/book")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> postBook(@RequestBody AddBookRequest addBookRequest, Authentication authentication) {
        try {
            adminService.postBook(addBookRequest);
            return ResponseEntity.ok("Book added successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error adding book: " + e.getMessage());
        }
    }

    @DeleteMapping("/secure/delete/book")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteBook(@RequestParam Long bookId, Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            adminService.deleteBook(userEmail, bookId);
            return ResponseEntity.ok("Book deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error deleting book: " + e.getMessage());
        }
    }

    @GetMapping("/secure/messages")
    @PreAuthorize("hasRole('ADMIN')")
    public Page<Message> getMessages(Authentication authentication,
                                   @RequestParam(value = "page", defaultValue = "0") int page,
                                   @RequestParam(value = "size", defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return adminService.findOpenMessages(pageable);
    }

    @PutMapping("/secure/message")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> putMessage(@RequestBody AdminMessageResponse adminMessageResponse,
                                           @RequestParam Long messageId,
                                           Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            adminService.putMessage(userEmail, adminMessageResponse.getResponse(), messageId);
            return ResponseEntity.ok("Message response sent successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error sending message response: " + e.getMessage());
        }
    }
}