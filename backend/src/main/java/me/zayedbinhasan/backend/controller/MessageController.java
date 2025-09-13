package me.zayedbinhasan.backend.controller;

import me.zayedbinhasan.backend.entity.Message;
import me.zayedbinhasan.backend.model.MessageRequest;
import me.zayedbinhasan.backend.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    @Autowired
    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping("/secure/add")
    public ResponseEntity<String> postMessage(Authentication authentication,
                                            @RequestBody MessageRequest messageRequest) {
        try {
            String userEmail = authentication.getName();
            if (messageRequest.getTitle() == null || messageRequest.getTitle().trim().isEmpty() ||
                messageRequest.getQuestion() == null || messageRequest.getQuestion().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Both title and question must be filled out");
            }
            messageService.postMessage(userEmail, messageRequest.getTitle().trim(), messageRequest.getQuestion().trim());
            return ResponseEntity.ok("Message posted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error posting message: " + e.getMessage());
        }
    }

    @GetMapping("/secure/user")
    public Page<Message> getMessagesByUser(Authentication authentication,
                                         @RequestParam(value = "page", defaultValue = "0") int page,
                                         @RequestParam(value = "size", defaultValue = "5") int size) {
        String userEmail = authentication.getName();
        Pageable pageable = PageRequest.of(page, size);
        return messageService.findMessagesByUserEmail(userEmail, pageable);
    }

    @GetMapping("/test")
    public ResponseEntity<String> testEndpoint() {
        return ResponseEntity.ok("Message API is working");
    }
}