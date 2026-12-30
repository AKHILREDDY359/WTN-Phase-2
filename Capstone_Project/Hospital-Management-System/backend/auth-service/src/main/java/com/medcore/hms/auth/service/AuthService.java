package com.medcore.hms.auth.service;

import com.medcore.hms.auth.client.PatientServiceClient;
import com.medcore.hms.auth.dto.AuthResponse;
import com.medcore.hms.auth.dto.LoginRequest;
import com.medcore.hms.auth.dto.RegisterRequest;
import com.medcore.hms.auth.dto.UserSummary;
import com.medcore.hms.auth.exception.DuplicateResourceException;
import com.medcore.hms.auth.exception.InvalidCredentialsException;
import com.medcore.hms.auth.model.Role;
import com.medcore.hms.auth.model.UserAccount;
import com.medcore.hms.auth.repository.UserAccountRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final UserAccountRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final PatientServiceClient patientServiceClient;
    private final KafkaEventPublisher eventPublisher;

    public AuthService(
            UserAccountRepository repository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            PatientServiceClient patientServiceClient,
            KafkaEventPublisher eventPublisher
    ) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.patientServiceClient = patientServiceClient;
        this.eventPublisher = eventPublisher;
    }

    public AuthResponse login(LoginRequest request) {
        UserAccount user = repository.findByEmailIgnoreCase(request.email().trim())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        String token = jwtService.generateToken(user);
        return new AuthResponse(token, toSummary(user));
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (repository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateResourceException("An account already exists with email: " + email);
        }

        String userId = generatePatientId();
        UserAccount user = new UserAccount(
                userId,
                request.name().trim(),
                email,
                passwordEncoder.encode(request.password()),
                Role.PATIENT,
                null
        );
        UserAccount saved = repository.save(user);

        syncPatientProfile(saved, request);
        eventPublisher.publish(
                "user.registered",
                saved.getId(),
                "New patient account registered: " + saved.getName() + " (" + saved.getId() + ").",
                "success"
        );

        String token = jwtService.generateToken(saved);
        return new AuthResponse(token, toSummary(saved));
    }

    private void syncPatientProfile(UserAccount user, RegisterRequest request) {
        try {
            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("id", user.getId());
            payload.put("name", user.getName());
            payload.put("email", user.getEmail());
            payload.put("phone", request.phone() == null || request.phone().isBlank() ? "+91 90000 00000" : request.phone().trim());
            payload.put("age", request.age() == null ? 26 : request.age());
            payload.put("gender", request.gender() == null || request.gender().isBlank() ? "Not specified" : request.gender());
            payload.put("bloodGroup", request.bloodGroup() == null || request.bloodGroup().isBlank() ? "O+" : request.bloodGroup());
            payload.put("allergies", request.allergies() == null || request.allergies().isBlank() ? "None" : request.allergies());
            payload.put("address", request.address() == null || request.address().isBlank() ? "Hyderabad" : request.address());
            patientServiceClient.createPatient(payload);
        } catch (Exception ex) {
            log.warn("Could not immediately sync patient profile {} to PatientService: {}", user.getId(), ex.getMessage());
        }
    }

    private String generatePatientId() {
        String id;
        do {
            id = "PAT-" + ThreadLocalRandom.current().nextInt(210, 999);
        } while (repository.existsById(id));
        return id;
    }

    private UserSummary toSummary(UserAccount user) {
        return new UserSummary(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name(),
                user.getDepartment()
        );
    }
}
