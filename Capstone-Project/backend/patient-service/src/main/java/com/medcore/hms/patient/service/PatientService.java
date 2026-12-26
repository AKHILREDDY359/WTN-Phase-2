package com.medcore.hms.patient.service;

import com.medcore.hms.patient.dto.PatientRequest;
import com.medcore.hms.patient.model.Patient;
import com.medcore.hms.patient.repository.PatientRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class PatientService {

    private final PatientRepository repository;
    private final PatientEventPublisher eventPublisher;

    public PatientService(PatientRepository repository, PatientEventPublisher eventPublisher) {
        this.repository = repository;
        this.eventPublisher = eventPublisher;
    }

    public List<Patient> findAll(String search) {
        if (search == null || search.isBlank()) {
            return repository.findAll();
        }
        String q = search.trim();
        return repository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrIdContainingIgnoreCase(q, q, q);
    }

    public Patient findById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Patient not found: " + id));
    }

    @Transactional
    public Patient create(PatientRequest request) {
        var existing = repository.findByEmailIgnoreCase(request.email().trim());
        if (existing.isPresent()) {
            return existing.get();
        }

        String id = (request.id() != null && !request.id().isBlank())
                ? request.id().trim()
                : nextId();

        Patient patient = new Patient(
                id,
                request.name().trim(),
                request.email().trim().toLowerCase(),
                defaultIfBlank(request.phone(), "+91 90000 00000"),
                request.age() == null ? 26 : request.age(),
                defaultIfBlank(request.gender(), "Not specified"),
                defaultIfBlank(request.bloodGroup(), "O+"),
                defaultIfBlank(request.allergies(), "None"),
                LocalDate.now().toString(),
                "—",
                defaultIfBlank(request.address(), "Hyderabad")
        );

        Patient saved = repository.save(patient);
        eventPublisher.publish("patient.registered", saved.getId(),
                "Patient " + saved.getName() + " (" + saved.getId() + ") registered.", "success");
        return saved;
    }

    @Transactional
    public Patient update(String id, PatientRequest request) {
        Patient patient = findById(id);
        patient.setName(request.name().trim());
        patient.setEmail(request.email().trim().toLowerCase());
        patient.setPhone(defaultIfBlank(request.phone(), patient.getPhone()));
        if (request.age() != null) patient.setAge(request.age());
        patient.setGender(defaultIfBlank(request.gender(), patient.getGender()));
        patient.setBloodGroup(defaultIfBlank(request.bloodGroup(), patient.getBloodGroup()));
        patient.setAllergies(defaultIfBlank(request.allergies(), patient.getAllergies()));
        patient.setAddress(defaultIfBlank(request.address(), patient.getAddress()));
        return repository.save(patient);
    }

    @Transactional
    public void delete(String id) {
        Patient patient = findById(id);
        repository.delete(patient);
    }

    private String nextId() {
        String id;
        do {
            id = "PAT-" + ThreadLocalRandom.current().nextInt(210, 999);
        } while (repository.existsById(id));
        return id;
    }

    private String defaultIfBlank(String value, String fallback) {
        return (value == null || value.isBlank()) ? fallback : value.trim();
    }
}
