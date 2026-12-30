package com.medcore.hms.billing.model;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "invoices")
public class Invoice {

    @Id
    @Column(length = 32)
    private String id;

    @Column(name = "appointment_id", length = 32)
    private String appointmentId;

    @Column(name = "patient_id", nullable = false, length = 32)
    private String patientId;

    @Column(name = "patient_name", nullable = false, length = 120)
    private String patientName;

    @Column(name = "doctor_name", nullable = false, length = 120)
    private String doctorName;

    @Column(nullable = false, length = 100)
    private String department;

    @Column(name = "invoice_date", nullable = false, length = 20)
    private String date;

    @Column(nullable = false)
    private Integer total;

    @Column(nullable = false, length = 24)
    private String status;

    @Column(name = "payment_method", length = 32)
    private String method;

    @Column(name = "paid_at", length = 32)
    private String paidAt;

    @OneToMany(mappedBy = "invoice", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<InvoiceItem> items = new ArrayList<>();

    public Invoice() {}

    public void addItem(InvoiceItem item) {
        item.setInvoice(this);
        this.items.add(item);
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getAppointmentId() { return appointmentId; }
    public void setAppointmentId(String appointmentId) { this.appointmentId = appointmentId; }
    public String getPatientId() { return patientId; }
    public void setPatientId(String patientId) { this.patientId = patientId; }
    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }
    public String getDoctorName() { return doctorName; }
    public void setDoctorName(String doctorName) { this.doctorName = doctorName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public Integer getTotal() { return total; }
    public void setTotal(Integer total) { this.total = total; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getMethod() { return method; }
    public void setMethod(String method) { this.method = method; }
    public String getPaidAt() { return paidAt; }
    public void setPaidAt(String paidAt) { this.paidAt = paidAt; }
    public List<InvoiceItem> getItems() { return items; }
    public void setItems(List<InvoiceItem> items) { this.items = items; }
}
