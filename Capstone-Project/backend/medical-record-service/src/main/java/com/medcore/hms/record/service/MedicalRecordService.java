package com.medcore.hms.record.service;

import com.medcore.hms.record.client.AppointmentServiceClient;
import com.medcore.hms.record.dto.CreateRecordRequest;
import com.medcore.hms.record.model.MedicalRecord;
import com.medcore.hms.record.model.PrescribedMedication;
import com.medcore.hms.record.model.Vitals;
import com.medcore.hms.record.repository.MedicalRecordRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class MedicalRecordService {

    private static final Logger log = LoggerFactory.getLogger(MedicalRecordService.class);

    private final MedicalRecordRepository repository;
    private final AppointmentServiceClient appointmentClient;
    private final RecordEventPublisher eventPublisher;

    public MedicalRecordService(
            MedicalRecordRepository repository,
            AppointmentServiceClient appointmentClient,
            RecordEventPublisher eventPublisher
    ) {
        this.repository = repository;
        this.appointmentClient = appointmentClient;
        this.eventPublisher = eventPublisher;
    }

    public List<MedicalRecord> list(String role, String userId, String patientIdFilter) {
        if ("PATIENT".equalsIgnoreCase(role) && userId != null && !userId.isBlank()) {
            return repository.findByPatientIdOrderByDateDesc(userId);
        }
        if (patientIdFilter != null && !patientIdFilter.isBlank()) {
            return repository.findByPatientIdOrderByDateDesc(patientIdFilter.trim());
        }
        return repository.findAll();
    }

    public MedicalRecord getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Medical record not found: " + id));
    }

    @Transactional
    public MedicalRecord create(CreateRecordRequest req) {
        MedicalRecord record = new MedicalRecord();
        record.setId(nextId("EMR-", 310, 999));
        record.setRxId(nextId("RX-", 210, 999));
        record.setAppointmentId(req.appointmentId());
        record.setPatientId(req.patientId().trim());
        record.setPatientName(req.patientName().trim());
        record.setDoctorId(req.doctorId().trim());
        record.setDoctorName(req.doctorName().trim());
        record.setDepartment(req.department().trim());
        record.setDate(LocalDate.now().toString());
        record.setDiagnosis(req.diagnosis().trim());
        record.setVitals(req.vitals() == null ? new Vitals("120/80 mmHg", "98.6 °F", "74 bpm", "99%") : req.vitals());
        record.setNotes(req.notes() == null ? "" : req.notes().trim());
        record.setFollowUpDate(req.followUpDate());

        if (req.medications() != null) {
            for (CreateRecordRequest.MedicationDto med : req.medications()) {
                if (med.name() != null && !med.name().isBlank()) {
                    record.addMedication(new PrescribedMedication(
                            med.name().trim(), med.dosage(), med.frequency(), med.duration()
                    ));
                }
            }
        }

        MedicalRecord saved = repository.save(record);

        if (req.appointmentId() != null && !req.appointmentId().isBlank()) {
            try {
                appointmentClient.updateStatus(req.appointmentId().trim(), Map.of("status", "COMPLETED"));
            } catch (Exception ex) {
                log.warn("Could not mark appointment {} COMPLETED: {}", req.appointmentId(), ex.getMessage());
            }
        }

        eventPublisher.publish(
                "prescription.issued",
                saved.getRxId(),
                "Prescription " + saved.getRxId() + " issued by " + saved.getDoctorName() + " for " + saved.getPatientName() + ".",
                "success"
        );
        return saved;
    }

    private String nextId(String prefix, int min, int max) {
        return prefix + ThreadLocalRandom.current().nextInt(min, max);
    }
}
