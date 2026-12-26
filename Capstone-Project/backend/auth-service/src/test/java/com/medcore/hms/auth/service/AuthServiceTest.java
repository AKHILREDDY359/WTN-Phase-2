package com.medcore.hms.auth.service;

import com.medcore.hms.auth.client.PatientServiceClient;
import com.medcore.hms.auth.dto.AuthResponse;
import com.medcore.hms.auth.dto.LoginRequest;
import com.medcore.hms.auth.dto.RegisterRequest;
import com.medcore.hms.auth.exception.DuplicateResourceException;
import com.medcore.hms.auth.exception.InvalidCredentialsException;
import com.medcore.hms.auth.model.Role;
import com.medcore.hms.auth.model.UserAccount;
import com.medcore.hms.auth.repository.UserAccountRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserAccountRepository repository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private JwtService jwtService;
    @Mock
    private PatientServiceClient patientServiceClient;
    @Mock
    private KafkaEventPublisher eventPublisher;

    @InjectMocks
    private AuthService authService;

    @Test
    void loginReturnsJwtForValidCredentials() {
        UserAccount user = new UserAccount("PAT-201", "Ananya Rao", "patient@medcore.health", "hashed", Role.PATIENT, null);
        when(repository.findByEmailIgnoreCase("patient@medcore.health")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("password123", "hashed")).thenReturn(true);
        when(jwtService.generateToken(user)).thenReturn("signed-jwt");

        AuthResponse response = authService.login(new LoginRequest("patient@medcore.health", "password123"));

        assertEquals("signed-jwt", response.token());
        assertEquals("PATIENT", response.user().role());
        assertEquals("PAT-201", response.user().id());
    }

    @Test
    void loginRejectsWrongPassword() {
        UserAccount user = new UserAccount("PAT-201", "Ananya Rao", "patient@medcore.health", "hashed", Role.PATIENT, null);
        when(repository.findByEmailIgnoreCase("patient@medcore.health")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrongpass", "hashed")).thenReturn(false);

        assertThrows(InvalidCredentialsException.class,
                () -> authService.login(new LoginRequest("patient@medcore.health", "wrongpass")));
    }

    @Test
    void registerRejectsDuplicateEmail() {
        when(repository.existsByEmailIgnoreCase("dup@medcore.health")).thenReturn(true);

        RegisterRequest req = new RegisterRequest("Test User", "dup@medcore.health", "password123", null, 25, "Male", "O+", "None", "Hyd");
        assertThrows(DuplicateResourceException.class, () -> authService.register(req));
    }

    @Test
    void registerSavesPatientAndPublishesEvent() {
        when(repository.existsByEmailIgnoreCase("new@medcore.health")).thenReturn(false);
        when(repository.existsById(anyString())).thenReturn(false);
        when(passwordEncoder.encode("password123")).thenReturn("hashed");
        when(repository.save(any(UserAccount.class))).thenAnswer(inv -> inv.getArgument(0));
        when(jwtService.generateToken(any(UserAccount.class))).thenReturn("new-jwt");

        RegisterRequest req = new RegisterRequest("Riya Sen", "new@medcore.health", "password123", "+91 90000 11111", 28, "Female", "A+", "None", "Pune");
        AuthResponse response = authService.register(req);

        assertEquals("new-jwt", response.token());
        assertEquals("Riya Sen", response.user().name());
        assertEquals("PATIENT", response.user().role());
        verify(eventPublisher).publish(anyString(), anyString(), anyString(), anyString());
    }
}
