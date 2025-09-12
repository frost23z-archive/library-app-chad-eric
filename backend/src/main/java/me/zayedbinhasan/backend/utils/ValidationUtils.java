package me.zayedbinhasan.backend.utils;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

public class ValidationUtils {

    // Name validation (letters, spaces, hyphens, apostrophes, Unicode supported)
    private static final Pattern NAME_PATTERN =
            Pattern.compile("^[\\p{L}][\\p{L}\\p{M} '-]*[\\p{L}]$|^[\\p{L}]$");

    // Username validation (alphanumeric, must start with letter, min 3 chars)
    private static final Pattern USERNAME_PATTERN =
            Pattern.compile("^[A-Za-z][A-Za-z0-9]{2,}$");

    // Email validation (basic RFC-like)
    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");

    // Password validation (≥8 chars, uppercase, lowercase, digit, special char)
    private static final Pattern PASSWORD_PATTERN =
            Pattern.compile("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,}$");

    private ValidationUtils() {
        // Utility class - prevent instantiation
    }

    // ===== Validation Methods =====

    public static boolean isValidName(String name) {
        if (name == null) return false;
        return NAME_PATTERN.matcher(name.trim()).matches();
    }

    public static boolean isValidUsername(String username) {
        if (username == null) return false;
        return USERNAME_PATTERN.matcher(username.trim()).matches();
    }

    public static boolean isValidEmail(String email) {
        if (email == null) return false;
        return EMAIL_PATTERN.matcher(email.trim()).matches();
    }

    public static boolean isValidPassword(String password) {
        if (password == null) return false;
        return PASSWORD_PATTERN.matcher(password).matches();
    }

    public static ValidationResult validateRegistrationData(String firstName, String lastName,
                                                            String email, String username, String password) {
        List<String> errors = new ArrayList<>();

        // Validate first name
        if (firstName == null || firstName.trim().isEmpty()) {
            errors.add("First name is required");
        } else if (!isValidName(firstName)) {
            errors.add("First name can only contain letters, spaces, hyphens, and apostrophes");
        }

        // Validate last name
        if (lastName == null || lastName.trim().isEmpty()) {
            errors.add("Last name is required");
        } else if (!isValidName(lastName)) {
            errors.add("Last name can only contain letters, spaces, hyphens, and apostrophes");
        }

        // Validate email
        if (email == null || email.trim().isEmpty()) {
            errors.add("Email is required");
        } else if (!isValidEmail(email)) {
            errors.add("Please enter a valid email address");
        }

        // Validate username
        if (username == null || username.trim().isEmpty()) {
            errors.add("Username is required");
        } else if (!isValidUsername(username)) {
            errors.add("Username must start with a letter, be at least 3 characters long, and contain only letters and numbers");
        }

        // Validate password
        if (password == null || password.trim().isEmpty()) {
            errors.add("Password is required");
        } else if (!isValidPassword(password)) {
            errors.add("Password must be at least 8 characters long and contain uppercase, lowercase, digit, and special character");
        }

        return new ValidationResult(errors.isEmpty(), errors);
    }

    // ===== Comprehensive Validation Methods =====

    public static ValidationResult validateLoginData(String usernameOrEmail, String password) {
        List<String> errors = new ArrayList<>();

        if (usernameOrEmail == null || usernameOrEmail.trim().isEmpty()) {
            errors.add("Username or email is required");
        }

        if (password == null || password.trim().isEmpty()) {
            errors.add("Password is required");
        }

        return new ValidationResult(errors.isEmpty(), errors);
    }

    // ===== Validation Result Class =====
    public static class ValidationResult {
        private final boolean valid;
        private final List<String> errors;

        public ValidationResult(boolean valid, List<String> errors) {
            this.valid = valid;
            this.errors = errors != null ? errors : new ArrayList<>();
        }

        public boolean isValid() {
            return valid;
        }

        public List<String> getErrors() {
            return errors;
        }

        public String getFirstError() {
            return errors.isEmpty() ? null : errors.get(0);
        }
    }
}
