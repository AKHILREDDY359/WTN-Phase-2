package com.medcore.hms.auth.config;

import com.medcore.hms.auth.model.Role;
import com.medcore.hms.auth.model.UserAccount;
import com.medcore.hms.auth.repository.UserAccountRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserAccountRepository repository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserAccountRepository repository, PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) {
            return;
        }
        String hash = passwordEncoder.encode("password123");
        repository.saveAll(List.of(
                new UserAccount("PAT-201", "Ananya Rao", "patient@medcore.health", hash, Role.PATIENT, null),
                new UserAccount("DOC-101", "Dr. Kavya Menon", "doctor@medcore.health", hash, Role.DOCTOR, "Cardiology"),
                new UserAccount("ADM-001", "Akhil Reddy", "admin@medcore.health", hash, Role.ADMIN, "Hospital Administration")
        ));
    }
}
