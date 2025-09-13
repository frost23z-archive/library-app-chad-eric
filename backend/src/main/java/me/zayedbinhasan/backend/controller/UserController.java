package me.zayedbinhasan.backend.controller;

import me.zayedbinhasan.backend.entity.User;
import me.zayedbinhasan.backend.model.LoginRequest;
import me.zayedbinhasan.backend.model.LoginResponse;
import me.zayedbinhasan.backend.model.RegisterRequest;
import me.zayedbinhasan.backend.model.UserDTO;
import me.zayedbinhasan.backend.service.JwtService;
import me.zayedbinhasan.backend.service.UserService;
import me.zayedbinhasan.backend.utils.ValidationUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public UserController(UserService userService, AuthenticationManager authenticationManager, JwtService jwtService) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest registerRequest) {
        try {
            // Pre-validate the request data
            ValidationUtils.ValidationResult validationResult = ValidationUtils.validateRegistrationData(
                    registerRequest.getFirstName(),
                    registerRequest.getLastName(),
                    registerRequest.getEmail(),
                    registerRequest.getUsername(),
                    registerRequest.getPassword()
            );

            if (!validationResult.isValid()) {
                return ResponseEntity.badRequest().body(String.join("; ", validationResult.getErrors()));
            }

            User savedUser = userService.createUser(
                    registerRequest.getFirstName(),
                    registerRequest.getLastName(),
                    registerRequest.getEmail(),
                    registerRequest.getUsername(),
                    registerRequest.getPassword()
            );

            UserDTO userDTO = userService.convertToDTO(savedUser);
            return ResponseEntity.ok(userDTO);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        try {
            // Pre-validate login data
            ValidationUtils.ValidationResult validationResult = ValidationUtils.validateLoginData(
                    loginRequest.getUsernameOrEmail(),
                    loginRequest.getPassword()
            );

            if (!validationResult.isValid()) {
                return ResponseEntity.badRequest().body(String.join("; ", validationResult.getErrors()));
            }

            // Support login with either username or email
            String cleanUsernameOrEmail = loginRequest.getUsernameOrEmail() != null ?
                    loginRequest.getUsernameOrEmail().trim() : null;

            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            cleanUsernameOrEmail,
                            loginRequest.getPassword()
                    )
            );

            if (authentication.isAuthenticated()) {
                String token = jwtService.generateToken(cleanUsernameOrEmail);
                User user = userService.findByUsernameOrEmail(cleanUsernameOrEmail);

                // Update last login time
                userService.updateLastLogin(user.getUsername());

                UserDTO userDTO = userService.convertToDTO(user);
                LoginResponse response = new LoginResponse(token, userDTO);
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.badRequest().body("Invalid credentials");
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Login failed: Invalid username/email or password");
        }
    }

    @GetMapping("/user/profile")
    public ResponseEntity<?> getUserProfile(Authentication authentication) {
        try {
            String username = authentication.getName();
            User user = userService.findByUsernameOrEmail(username);

            if (user != null) {
                UserDTO userDTO = userService.convertToDTO(user);
                return ResponseEntity.ok(userDTO);
            }

            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to get user profile");
        }
    }

    @PostMapping("/admin/create")
    public ResponseEntity<String> createAdmin(@RequestBody RegisterRequest registerRequest) {
        try {
            ValidationUtils.ValidationResult validationResult = ValidationUtils.validateRegistrationData(
                    registerRequest.getFirstName(),
                    registerRequest.getLastName(),
                    registerRequest.getEmail(),
                    registerRequest.getUsername(),
                    registerRequest.getPassword()
            );

            if (!validationResult.isValid()) {
                return ResponseEntity.badRequest().body(String.join("; ", validationResult.getErrors()));
            }

            // Create admin user
            User user = userService.createUser(
                    registerRequest.getFirstName(),
                    registerRequest.getLastName(),
                    registerRequest.getEmail(),
                    registerRequest.getUsername(),
                    registerRequest.getPassword()
            );

            // Set admin role
            user.setRole("ADMIN");
            userService.saveUser(user);

            return ResponseEntity.ok("Admin created successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Registration failed: " + e.getMessage());
        }
    }
}
