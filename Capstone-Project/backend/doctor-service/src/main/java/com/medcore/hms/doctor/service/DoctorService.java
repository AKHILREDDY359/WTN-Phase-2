package com.medcore.hms.doctor.service;

import com.medcore.hms.doctor.dto.AvailabilityUpdateRequest;
import com.medcore.hms.doctor.dto.DepartmentRequest;
import com.medcore.hms.doctor.dto.DoctorResponse;
import com.medcore.hms.doctor.model.Department;
import com.medcore.hms.doctor.model.Doctor;
import com.medcore.hms.doctor.repository.DepartmentRepository;
import com.medcore.hms.doctor.repository.DoctorRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Arrays;
import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final DepartmentRepository departmentRepository;
    private final DoctorEventPublisher eventPublisher;

    public DoctorService(
            DoctorRepository doctorRepository,
            DepartmentRepository departmentRepository,
            DoctorEventPublisher eventPublisher
    ) {
        this.doctorRepository = doctorRepository;
        this.departmentRepository = departmentRepository;
        this.eventPublisher = eventPublisher;
    }

    public List<Department> listDepartments() {
        return departmentRepository.findAll();
    }

    @Transactional
    public Department createDepartment(DepartmentRequest request) {
        if (departmentRepository.existsByNameIgnoreCase(request.name().trim())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Department already exists: " + request.name());
        }
        String id = String.format("DEPT-%02d", departmentRepository.count() + 1);
        Department department = new Department(
                id,
                request.name().trim(),
                request.wing() == null || request.wing().isBlank() ? "Block A · Floor 4" : request.wing().trim(),
                request.headDoctor() == null ? "" : request.headDoctor().trim(),
                request.doctorsCount() == null ? 1 : request.doctorsCount(),
                request.activeBeds() == null ? 10 : request.activeBeds(),
                request.description() == null ? "" : request.description().trim(),
                "ACTIVE"
        );
        Department saved = departmentRepository.save(department);
        eventPublisher.publish("doctor.department.created", saved.getId(),
                "Department \"" + saved.getName() + "\" created in " + saved.getWing() + ".", "info");
        return saved;
    }

    public List<DoctorResponse> listDoctors(String department, String search, Boolean available) {
        List<Doctor> doctors = (department != null && !department.isBlank() && !"ALL".equalsIgnoreCase(department))
                ? doctorRepository.findByDepartmentIgnoreCase(department.trim())
                : doctorRepository.findAll();

        return doctors.stream()
                .filter(d -> available == null || available.equals(d.getAvailable()))
                .filter(d -> {
                    if (search == null || search.isBlank()) return true;
                    String q = search.trim().toLowerCase();
                    return d.getName().toLowerCase().contains(q)
                            || d.getDepartment().toLowerCase().contains(q)
                            || d.getSpecialization().toLowerCase().contains(q);
                })
                .map(this::toResponse)
                .toList();
    }

    public DoctorResponse getDoctor(String id) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Doctor not found: " + id));
        return toResponse(doctor);
    }

    @Transactional
    public DoctorResponse updateAvailability(String id, AvailabilityUpdateRequest request) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Doctor not found: " + id));

        if (request.available() != null) {
            doctor.setAvailable(request.available());
        }
        if (request.days() != null) {
            doctor.setDaysCsv(String.join(",", request.days()));
        }
        if (request.slots() != null) {
            doctor.setSlotsCsv(String.join(",", request.slots()));
        }

        Doctor saved = doctorRepository.save(doctor);
        String msg = saved.getName() + " schedule updated (" + (saved.getAvailable() ? "Available" : "Unavailable") + ").";
        eventPublisher.publish("doctor.schedule.updated", saved.getId(), msg,
                saved.getAvailable() ? "success" : "warning");
        return toResponse(saved);
    }

    private DoctorResponse toResponse(Doctor d) {
        return new DoctorResponse(
                d.getId(),
                d.getName(),
                d.getEmail(),
                d.getDepartment(),
                d.getSpecialization(),
                d.getQualification(),
                d.getExperienceYears(),
                d.getConsultationFee(),
                d.getRating(),
                d.getRoom(),
                splitCsv(d.getDaysCsv()),
                splitCsv(d.getSlotsCsv()),
                d.getAvailable()
        );
    }

    private List<String> splitCsv(String csv) {
        if (csv == null || csv.isBlank()) return List.of();
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
    }
}
