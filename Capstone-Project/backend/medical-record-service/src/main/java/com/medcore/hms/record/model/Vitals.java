package com.medcore.hms.record.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class Vitals {

    @Column(name = "vital_bp", length = 40)
    private String bp;

    @Column(name = "vital_temp", length = 40)
    private String temp;

    @Column(name = "vital_pulse", length = 40)
    private String pulse;

    @Column(name = "vital_spo2", length = 40)
    private String spo2;

    public Vitals() {}

    public Vitals(String bp, String temp, String pulse, String spo2) {
        this.bp = bp;
        this.temp = temp;
        this.pulse = pulse;
        this.spo2 = spo2;
    }

    public String getBp() { return bp; }
    public void setBp(String bp) { this.bp = bp; }
    public String getTemp() { return temp; }
    public void setTemp(String temp) { this.temp = temp; }
    public String getPulse() { return pulse; }
    public void setPulse(String pulse) { this.pulse = pulse; }
    public String getSpo2() { return spo2; }
    public void setSpo2(String spo2) { this.spo2 = spo2; }
}
