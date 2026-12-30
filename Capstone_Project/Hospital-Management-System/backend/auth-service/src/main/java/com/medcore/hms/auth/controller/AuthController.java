package com.medcore.hms.auth.controller;

import com.medcore.hms.auth.dto.AuthResponse;
import com.medcore.hms.auth.dto.LoginRequest;
import com.medcore.hms.auth.dto.RegisterRequest;
import com.medcore.hms.auth.dto.UserSummary;
import com.medcore.hms.auth.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "Login, registration, and JWT session endpoints")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    @Operation(summary = "Authenticate user and issue JWT")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register")
    @Operation(summary = "Register a new patient account and issue JWT")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(request));
    }

    @GetMapping("/me")
    @Operation(summary = "Inspect authenticated user claims forwarded by API Gateway")
    public ResponseEntity<UserSummary> me(
            @RequestHeader(value = "X-User-Id", defaultValue = "") String id,
            @RequestHeader(value = "X-User-Name", defaultValue = "") String name,
            @RequestHeader(value = "X-User-Email", defaultValue = "") String email,
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role
    ) {
        return ResponseEntity.ok(new UserSummary(id, name, email, role, null));
    }
}
