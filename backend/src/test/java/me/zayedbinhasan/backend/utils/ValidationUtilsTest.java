package me.zayedbinhasan.backend.utils;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class ValidationUtilsTest {
    @Test
    void testIsValidName() {
        // Valid names (letters, spaces, hyphens, apostrophes, Unicode supported)
        assertTrue(ValidationUtils.isValidName("John"));
        assertTrue(ValidationUtils.isValidName("Mary Jane"));
        assertTrue(ValidationUtils.isValidName("Jean-Pierre"));
        assertTrue(ValidationUtils.isValidName("O'Connor"));
        assertTrue(ValidationUtils.isValidName("Anna Maria"));

        // Invalid names
        assertFalse(ValidationUtils.isValidName("John123")); // contains numbers
        assertFalse(ValidationUtils.isValidName("John@Doe")); // contains special chars
        assertFalse(ValidationUtils.isValidName("John_Doe")); // contains underscore
        assertFalse(ValidationUtils.isValidName(null));
        assertFalse(ValidationUtils.isValidName(""));
        assertFalse(ValidationUtils.isValidName("   "));
    }

    @Test
    void testIsValidUsername() {
        // Valid usernames (start with letter, alphanumeric, min 3 chars)
        assertTrue(ValidationUtils.isValidUsername("user123"));
        assertTrue(ValidationUtils.isValidUsername("john"));
        assertTrue(ValidationUtils.isValidUsername("a12"));
        assertTrue(ValidationUtils.isValidUsername("testUser"));

        // Invalid usernames
        assertFalse(ValidationUtils.isValidUsername("123user")); // starts with number
        assertFalse(ValidationUtils.isValidUsername("us")); // too short
        assertFalse(ValidationUtils.isValidUsername("user.name")); // contains dot
        assertFalse(ValidationUtils.isValidUsername("user-name")); // contains hyphen
        assertFalse(ValidationUtils.isValidUsername("user_name")); // contains underscore
        assertFalse(ValidationUtils.isValidUsername("user@name")); // contains special char
        assertFalse(ValidationUtils.isValidUsername(null));
        assertFalse(ValidationUtils.isValidUsername(""));
        assertFalse(ValidationUtils.isValidUsername("   "));
    }

    @Test
    void testIsValidEmail() {
        // Valid emails
        assertTrue(ValidationUtils.isValidEmail("test@example.com"));
        assertTrue(ValidationUtils.isValidEmail("user.name@domain.co.uk"));
        assertTrue(ValidationUtils.isValidEmail("user+tag@example.org"));

        // Invalid emails
        assertFalse(ValidationUtils.isValidEmail("invalid.email")); // no @
        assertFalse(ValidationUtils.isValidEmail("@example.com")); // no local part
        assertFalse(ValidationUtils.isValidEmail("test@")); // no domain
        assertFalse(ValidationUtils.isValidEmail("test")); // no @ or domain
        assertFalse(ValidationUtils.isValidEmail("test@domain")); // no TLD
        assertFalse(ValidationUtils.isValidEmail(null));
        assertFalse(ValidationUtils.isValidEmail(""));
        assertFalse(ValidationUtils.isValidEmail("   "));
    }

    @Test
    void testIsValidPassword() {
        // Valid passwords (8+ chars, uppercase, lowercase, digit, special char)
        assertTrue(ValidationUtils.isValidPassword("Password123!"));
        assertTrue(ValidationUtils.isValidPassword("MyPassword@456"));
        assertTrue(ValidationUtils.isValidPassword("Secure$1234"));
        assertTrue(ValidationUtils.isValidPassword("Valid123!"));

        // Invalid passwords
        assertFalse(ValidationUtils.isValidPassword("password")); // no uppercase, no digit, no special char
        assertFalse(ValidationUtils.isValidPassword("PASSWORD")); // no lowercase, no digit, no special char
        assertFalse(ValidationUtils.isValidPassword("Password")); // no digit, no special char
        assertFalse(ValidationUtils.isValidPassword("Password123")); // no special char
        assertFalse(ValidationUtils.isValidPassword("Pass12!")); // too short (7 chars)
        assertFalse(ValidationUtils.isValidPassword("12345678")); // no letters, no special char
        assertFalse(ValidationUtils.isValidPassword(null));
        assertFalse(ValidationUtils.isValidPassword(""));
    }

    @Test
    void testValidateRegistrationData() {
        // Valid registration data
        ValidationUtils.ValidationResult result = ValidationUtils.validateRegistrationData(
                "John", "Doe", "john.doe@example.com", "john123", "Password123!"
        );
        assertTrue(result.isValid());
        assertTrue(result.getErrors().isEmpty());

        // Invalid registration data - multiple errors
        result = ValidationUtils.validateRegistrationData(
                "", "Doe123", "invalid-email", "jo", "weak"
        );
        assertFalse(result.isValid());
        assertFalse(result.getErrors().isEmpty());
        assertEquals("First name is required", result.getFirstError());

        // Test individual field validation through comprehensive method
        result = ValidationUtils.validateRegistrationData(
                "John", "Doe", "john@example.com", "john123", "Password123!"
        );
        assertTrue(result.isValid());
    }

    @Test
    void testValidateLoginData() {
        // Valid login data
        ValidationUtils.ValidationResult result = ValidationUtils.validateLoginData(
                "john123", "anypassword"
        );
        assertTrue(result.isValid());
        assertTrue(result.getErrors().isEmpty());

        // Valid login with email
        result = ValidationUtils.validateLoginData(
                "john@example.com", "anypassword"
        );
        assertTrue(result.isValid());

        // Invalid login data
        result = ValidationUtils.validateLoginData("", "");
        assertFalse(result.isValid());
        assertEquals(2, result.getErrors().size());
        assertEquals("Username or email is required", result.getFirstError());

        // Null username
        result = ValidationUtils.validateLoginData(null, "password");
        assertFalse(result.isValid());
        assertTrue(result.getErrors().contains("Username or email is required"));
    }

    @Test
    void testValidationResult() {
        // Test ValidationResult class
        ValidationUtils.ValidationResult validResult = new ValidationUtils.ValidationResult(true, null);
        assertTrue(validResult.isValid());
        assertTrue(validResult.getErrors().isEmpty());
        assertNull(validResult.getFirstError());

        // Test with errors
        java.util.List<String> errors = java.util.Arrays.asList("Error 1", "Error 2");
        ValidationUtils.ValidationResult invalidResult = new ValidationUtils.ValidationResult(false, errors);
        assertFalse(invalidResult.isValid());
        assertEquals(2, invalidResult.getErrors().size());
        assertEquals("Error 1", invalidResult.getFirstError());
    }
}
